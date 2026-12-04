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

// Every sample described by the sample.json files: { dir, url, name, ... }, in the order the sidebar shows them.
function listSamples() {
    var order = JSON.parse(fs.readFileSync(paths.sampleOrder, 'utf8'));
    var data = glob.sync(config.samplejson[0], { silent: true }).map(function (file) {
        return JSON.parse(fs.readFileSync(file, 'utf8'));
    });
    var samples = [];
    Object.keys(order).forEach(function (category) {
        order[category].forEach(function (name) {
            data.filter(function (component) {
                return component.name === name && component.category === category;
            }).forEach(function (component) {
                component.samples.forEach(function (sample) {
                    samples.push({
                        dir: component.directory,
                        url: sample.url,
                        name: sample.name,
                        componentName: component.name,
                        description: sample.description
                    });
                });
            });
        });
    });
    return samples;
}

// Everything `gulp build` generates. `gulp clean` and the end of `gulp serve` remove these.
function generatedTargets() {
    var shellTargets = config.shellFiles.map(function (file) { return './' + file; });
    var listTargets = Object.keys(listFiles).map(function (key) { return inCommon(listFiles[key]); });
    var sampleTargets = [];
    listSamples().forEach(function (sample) {
        sampleTargets.push(path.join(paths.src, sample.dir, sample.url + config.stack.fileSuffix));
        sampleTargets.push(path.join(config.standalone.outDir, sample.dir, sample.url));
    });
    return [paths.dist].concat(shellTargets, listTargets, sampleTargets);
}

// Removes the standalone component folders again once they are empty.
function removeEmptyStandaloneDirs() {
    var dirs = {};
    listSamples().forEach(function (sample) { dirs[sample.dir] = true; });
    Object.keys(dirs).forEach(function (dir) {
        var target = path.join(config.standalone.outDir, dir);
        if (fs.existsSync(target) && fs.readdirSync(target).length === 0) {
            fs.rmdirSync(target);
        }
    });
}

function removeGenerated() {
    generatedTargets().forEach(function (target) {
        fs.rmSync(target, { recursive: true, force: true });
    });
    removeEmptyStandaloneDirs();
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

// Finds the element with the given id and returns its inner markup (handles nested divs).
function innerOfDiv(html, id) {
    var open = new RegExp('<div[^>]*id=["\']' + id + '["\'][^>]*>').exec(html);
    if (!open) { return { inner: '', start: -1, end: -1 }; }
    var start = open.index, pos = start + open[0].length, depth = 1, tag = /<(\/?)div\b[^>]*>/g;
    tag.lastIndex = pos;
    var m;
    while ((m = tag.exec(html))) {
        depth += m[1] ? -1 : 1;
        if (depth === 0) {
            return { inner: html.slice(pos, m.index).trim(), start: start, end: m.index + m[0].length };
        }
    }
    return { inner: html.slice(pos).trim(), start: start, end: html.length };
}

// The sample's markup without its description blocks, the two descriptions, and its script as written.
function readSample(sample) {
    var base = path.join(paths.src, sample.dir, sample.url);
    var html = fs.readFileSync(base + '.html', 'utf8');
    var action = innerOfDiv(html, 'action-description');
    var description = innerOfDiv(html, 'description');
    var cut = html.length;
    [action, description].forEach(function (block) {
        if (block.start !== -1) { cut = Math.min(cut, block.start); }
    });
    return {
        html: html.slice(0, cut).trim(),
        actionDescription: action.inner,
        description: description.inner,
        js: fs.readFileSync(base + '.js', 'utf8')
    };
}

function installedVersion() {
    return require('@syncfusion/ej2/package.json').version;
}

/** Writes <sample>-stack.json, the project that "Edit in StackBlitz" posts. It loads Syncfusion from the CDN, because StackBlitz cannot reach localhost. */
gulp.task('stack-json', function (done) {
    var cdn = config.stack.cdn.replace('{version}', installedVersion());
    listSamples().forEach(function (sample) {
        var parts = readSample(sample);
        var files = {
            'index.html': [
                '<html><head>',
                '<script src="' + cdn + '/dist/ej2.min.js" type="text/javascript"></script>',
                '<link href="' + cdn + '/{{theme}}.css" rel="stylesheet">',
                '<style>body{touch-action:none;}.control-section{margin-top:100px;}</style>',
                '</head><body><div class="stackblitz-container {{theme}}">',
                parts.html,
                '</div></body></html>'
            ].join('\n'),
            // StackBlitz does not run the file with `this` set to window, so the sample is assigned to window.default explicitly.
            'index.js': '{{ripple}}\n' + parts.js.replace(/\bthis\.default\s*=/, 'window.default =') + '\nwindow.default();\n'
        };
        fs.writeFileSync(path.join(paths.src, sample.dir, sample.url + config.stack.fileSuffix), JSON.stringify(files));
    });
    done();
});

function fill(template, values) {
    return template.replace(/\{\{(\w+)\}\}/g, function (match, key) {
        return Object.prototype.hasOwnProperty.call(values, key) ? values[key] : match;
    });
}

function plainText(html) {
    return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

/** Writes <dir>/<sample>/index.html, index.js and index.css, the page "Open in new page" opens. It uses the local dist/ folder. */
gulp.task('standalone', function (done) {
    var standalone = config.standalone;
    var template = fs.readFileSync(path.join(paths.shell, standalone.template), 'utf8');
    var css = fs.readFileSync(path.join(paths.shell, standalone.css), 'utf8');
    var samples = listSamples();

    samples.forEach(function (sample, index) {
        var parts = readSample(sample);
        var folder = path.join(standalone.outDir, sample.dir, sample.url);
        var depth = path.relative(folder, '.').split(path.sep).length;
        var root = new Array(depth + 1).join('../');
        var prev = samples[index - 1];
        var next = samples[index + 1];
        var title = standalone.titles[sample.dir] || sample.componentName;
        var link = function (target) {
            return target ? 'href="' + root + target.dir + '/' + target.url + '/index.html"' : 'class="e-disabled"';
        };
        fs.mkdirSync(folder, { recursive: true });
        fs.writeFileSync(path.join(folder, 'index.html'), fill(template, {
            title: standalone.titlePattern.replace('{component}', title).replace('{sample}', sample.name),
            metaDescription: plainText(parts.actionDescription || sample.description || ''),
            root: root,
            defaultTheme: standalone.defaultTheme,
            homeUrl: standalone.homeUrl,
            headerText: standalone.headerText,
            productUrl: standalone.productUrl,
            downloadUrl: standalone.downloadUrl,
            prevLink: link(prev),
            nextLink: link(next),
            sampleName: sample.name,
            componentName: sample.componentName,
            componentTitle: title,
            categoryUrl: standalone.categoryUrl.replace('{dir}', sample.dir).replace('{url}', sample.url),
            actionDescription: parts.actionDescription,
            sampleHtml: parts.html,
            description: parts.description
        }));
        fs.writeFileSync(path.join(folder, 'index.css'), css);
        fs.writeFileSync(path.join(folder, 'index.js'),
            'ej.base.enableRipple(window.ripple);\n' + parts.js + '\nwindow.default();\n');
    });
    done();
});

gulp.task('build', gulp.series('clean', 'shell', 'ship-deps', 'create-locale', 'samplelist', 'stack-json', 'standalone'));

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
            if (server.cleanOnExit) {
                removeGenerated();
                console.log('Removed generated files.');
            }
        }
        process.exit(0);
    }

    ['SIGINT', 'SIGTERM', 'SIGBREAK'].forEach(function (signal) {
        process.on(signal, cleanupAndExit);
    });

    bs.init({
        server: { baseDir: server.baseDir },
        port: server.port,
        listen: 'localhost',
        ui: false,
        notify: false,
        open: false,
        files: server.watch
    }, done);
    gulp.watch(config.samplejson, gulp.series('samplelist'));
}));

gulp.task('default', gulp.series('build'));
