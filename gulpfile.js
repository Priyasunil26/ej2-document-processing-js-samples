'use strict';

var fs = require('fs');
var path = require('path');
var glob = require('glob');
var gulp = require('gulp');
var elasticlunr = require('elasticlunr');

// Every path, file list and server setting comes from config.json.
var config = require('./config.json');
var paths = config.paths;
var listFiles = config.sampleListFiles;
var isJavaScript = config.platform === 'javascript';

function inCommon(file) {
    return path.join(paths.common, file);
}

// Everything `gulp build` generates. `gulp clean` and the end of `gulp serve` remove these.
function generatedTargets() {
    var shellTargets = config.shellFiles.map(function (file) { return './' + file; });
    var listTargets = Object.keys(listFiles).map(function (key) { return inCommon(listFiles[key]); });
    return [paths.dist].concat(shellTargets, listTargets);
}

function removeGenerated() {
    generatedTargets().forEach(function (target) {
        fs.rmSync(target, { recursive: true, force: true });
    });
}

/** Removes everything the build generates. */
gulp.task('clean', function (done) {
    removeGenerated();
    done();
});

/** Copies the shell files (index.html, web.config, favicon, manifest, ...) from the shell folder to the project root. */
gulp.task('shell', function (done) {
    config.shellFiles.forEach(function (file) {
        fs.copyFileSync(path.join(paths.shell, file), './' + file);
    });
    done();
});

/** Copies the Syncfusion bundle, themes, fuse.js and the pdf / pdfviewer wasm libraries into dist/. */
gulp.task('ship-deps', gulp.parallel(config.shipDeps.map(function (entry, index) {
    var task = function () {
        return gulp.src(entry.src, { encoding: false }).pipe(gulp.dest(entry.dest));
    };
    Object.defineProperty(task, 'name', { value: 'ship-deps-' + index });
    return task;
})));

// Merges every locale.json found by paths.locale into dist/locale-string.js.
gulp.task('create-locale', function (done) {
    var merged = {};
    glob.sync(paths.locale, { silent: true }).forEach(function (file) {
        merged = extend({}, merged, JSON.parse(fs.readFileSync(file, 'utf8')), true);
    });
    fs.mkdirSync(paths.dist, { recursive: true });
    fs.writeFileSync(path.join(paths.dist, 'locale-string.js'), 'window.Locale=' + JSON.stringify(merged) + ';');
    done();
});

function extend(target, first, second) {
    [first, second].forEach(function (source) {
        Object.keys(source || {}).forEach(function (key) {
            var value = source[key];
            if (value && value.constructor === Object) {
                target[key] = extend({}, target[key] && target[key].constructor === Object ? target[key] : {}, value);
            } else {
                target[key] = value;
            }
        });
    });
    return target;
}

function readSampleJsons() {
    return glob.sync(config.samplejson[0], { silent: true }).map(function (file) {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    });
}

function addUid(parentId, items, state) {
    items.forEach(function (item, i) {
        item.uid = parentId + i;
        if (item.samples) {
            state.subCategory = [];
            addUid('00' + state.intId + i, item.samples, state);
            state.intId++;
        } else {
            var index = state.subCategory.indexOf(item.category);
            if (index === -1) {
                state.subCategory.push(item.category);
                index = state.subCategory.length - 1;
            }
            item.order = index;
        }
    });
}

function buildSearchIndex(result) {
    elasticlunr.clearStopWords();
    var instance = elasticlunr(function () {
        this.addField('component');
        this.addField('name');
        this.setRef('uid');
    });
    result.forEach(function (collection) {
        collection.samples.forEach(function (sample) {
            sample.component = collection.name;
            sample.dir = collection.directory;
            sample.parentId = collection.uid;
            sample.hideOnDevice = collection.hideOnDevice ? collection.hideOnDevice : sample.hideOnDevice;
            instance.addDoc(sample);
        });
    });
    return JSON.stringify(instance.toJSON());
}

/** Orders the sample.json files with sampleOrder.json and assigns ids; returns the list and its search index. */
function buildSampleData() {
    var order = JSON.parse(fs.readFileSync(paths.sampleOrder, 'utf8'));
    var data = readSampleJsons();
    var result = [];

    Object.keys(order).forEach(function (category, categoryIndex) {
        order[category].forEach(function (component) {
            var match = data.filter(function (d) {
                return d.name === component && d.category === category;
            })[0];
            if (!match) {
                throw new Error('No sample.json found for "' + component + '" in category "' + category + '"');
            }
            match.order = categoryIndex;
            result.push(match);
        });
    });

    addUid('0', result, { intId: 0, subCategory: [] });
    // buildSearchIndex adds component / dir / parentId to every sample, so it has to run before the list is serialised.
    var searchIndex = buildSearchIndex(result);
    return { list: JSON.stringify(result), searchIndex: searchIndex };
}

/** Writes samplelist.js and search-index.js. */
gulp.task('combine-samplelist', function (done) {
    var data = buildSampleData();
    var assign = isJavaScript ? 'window.' : 'export let ';
    var equals = isJavaScript ? ' =' : ' : any =';
    fs.writeFileSync(inCommon(listFiles.search), (isJavaScript ? 'window.searchIndex  =' : '') + data.searchIndex);
    fs.writeFileSync(inCommon(listFiles.list),
        assign + 'samplesList ' + equals + data.list + ';\n\n' + assign + 'apiList ' + equals + '{}');
    done();
});

/** Writes the SEO copy of the sample list. */
gulp.task('combine-seo-list', function (done) {
    var data = buildSampleData();
    fs.writeFileSync(inCommon(listFiles.seo),
        'var samplesList =' + data.list + ';\nexports.samplesList = samplesList;');
    done();
});

gulp.task('samplelist', gulp.series('combine-samplelist', 'combine-seo-list'));

gulp.task('build', gulp.series('clean', 'shell', 'ship-deps', 'create-locale', 'samplelist'));

gulp.task('watch', function () {
    return gulp.watch(config.samplejson, gulp.series('samplelist'));
});

/** Builds and serves; removes the generated files again when the server is stopped. */
gulp.task('serve', gulp.series('build', function (done) {
    var server = config.server;
    var bs = require('browser-sync').create(server.name);
    var cleaned = false;

    function cleanupAndExit() {
        if (!cleaned) {
            cleaned = true;
            try { bs.exit(); } catch (e) { /* server already stopped */ }
            // if (server.cleanOnExit) {
            //     removeGenerated();
            //     console.log('Removed generated files.');
            // }
        }
        process.exit(0);
    }

    ['SIGINT', 'SIGTERM', 'SIGBREAK'].forEach(function (signal) {
        process.on(signal, cleanupAndExit);
    });

    bs.init({
        server: { baseDir: server.baseDir },
        port: server.port,
        ui: false,
        notify: false,
        open: false,
        files: server.watch
    }, done);
    gulp.watch(config.samplejson, gulp.series('samplelist'));
}));

gulp.task('default', gulp.series('build'));
