var cBlock = ['sb-src-code.hljs.javascript', 'sb-src-code.hljs.xml'];
var switcherPopup;
var themeSwitherPopup;
var openedPopup;
var searchPopup;
var settingsPopup;
var sidebar;
var settingsidebar;
var preventToggle;
var prevAction;
var searchInstance;
var headerThemeSwitch = document.getElementById('header-theme-switcher');
var settingElement = ej.base.select('.sb-setting-btn');
var themeList = document.getElementById('themelist');
var themeCollection = ['material3', 'bootstrap5', 'fluent2', 'tailwind3', 'fluent2-highcontrast', 'highcontrast', 'tailwind', 'fluent', 'material3-dark', 'bootstrap5-dark', 'fluent2-dark', 'tailwind-dark', 'tailwind3-dark', 'fluent-dark'];
var themesToRedirect = ['material', 'material-dark', 'bootstrap4', 'bootstrap', 'bootstrap-dark', 'fabric', 'fabric-dark'];
var darkIgnore = ['highcontrast', 'fluent2-highcontrast'];
var themeDarkButton = document.getElementById('sb-dark-theme');
var darkButton = document.getElementById('sb-dark-span');
var themeModeDropDown;
var themeDropDown;
var contentTab;
var sourceTab;
var isExternalNavigation = true;
var defaultTree = false;
var intialLoadCompleted = false;
var resizeManualTrigger = false;
var reloadPageForRedirection = false;
var leftToggle = ej.base.select('#sb-toggle-left');
var sbRightPane = ej.base.select('.sb-right-pane');
var sbContentOverlay = ej.base.select('.sb-content-overlay');
var sbBodyOverlay = ej.base.select('.sb-body-overlay');
var sbHeader = ej.base.select('#sample-header');
var resetSearch = ej.base.select('.sb-reset-icon');
var urlRegex = /(npmci\.syncfusion\.com|ej2\.syncfusion\.com)(\/)(development|production)*/;
var aiUrlRegex = /\/ai-[^\/]+\//;
var aiControlRegex = /^ai-.*/;
var aiRegex = /\b(?:ai-(?!assistview\b)[a-z-]+|[a-z-]*smart[a-z-]*|[a-z-]*summariz[a-z-]*)\b/i;
var sampleRegex = /#\/(([^\/]+\/)+[^\/\.]+)/;
// Regex for removing hidden codes
var reg = /.*custom code start([\S\s]*?)custom code end.*/g;
var sbArray = ['angular', 'nextjs', 'react', 'typescript', 'aspnetcore', 'aspnetmvc', 'vue', 'blazor'];
var sbObj = {
    'angular': 'angular',
    'nextjs': 'nextjs',
    'typescript': '',
    'react': 'react',
    'vue': 'vue',
    'blazor': 'blazor'
};
var searchEle = ej.base.select('#search-popup');
var inputele = ej.base.select('#search-input');
var searchOverlay = ej.base.select('.e-search-overlay');
var searchButton = document.getElementById('sb-trigger-search');
var setResponsiveElement = ej.base.select('.setting-responsive');
var isMobile = window.matchMedia('(max-width:550px)').matches;
var isTablet = window.matchMedia('(min-width:600px) and (max-width: 850px)').matches;
var isPc = window.matchMedia('(min-width:850px)').matches;
var selectedTheme = getCleanHash().split('/')[1] || getThemeDefault();
var toggleAnim = new ej.base.Animation({ duration: 500, timingFunction: 'ease' });
var controlSampleData = {};
var documentLibraryControls = ['pdf', 'excel', 'word', 'powerpoint'];
var samplesList = getSampleList();
var samplesTreeList = [];
var execFunction = {};
var searchListView;
var sourceTabItems = [];
var hsplitter = '<div class="sb-toolbar-splitter sb-custom-item"></div>';
var openNewTemplate = "<div class=\"sb-custom-item sb-open-new-wrapper\"><a id=\"openNew\" role='tab' target=\"_blank\" aria-label=\"Open new sample\">\n<div class=\"sb-icons sb-icon-Popout\"></div></a></div>";
var wcagTemplate = '<span class="sb-plnkr-text">WCAG 2.2</span>';
var plnrTemplate = '<span class="sb-icons sb-icons-plnkr" role="presentation"></span><span class="sb-plnkr-text">Edit in StackBlitz</span>';
var contentToolbarTemplate = '<div class="sb-desktop-setting"><button id="wcag-btn" role="tab" aria-label="WCAG 2.2 accessibility check" tabindex="0" class="sb-custom-item sb-plnr-section">' +
    wcagTemplate + '</button>' + hsplitter + '<button id="open-plnkr" role="tab" aria-label="Open Edit in StackBlitz" tabindex="0" class="sb-custom-item sb-plnr-section">' +
    plnrTemplate + '</button>' + hsplitter + openNewTemplate +
    '</div><div class="sb-icons sb-mobile-setting"></div>';
var tabContentToolbar = ej.base.createElement('div', { className: 'sb-content-toolbar', innerHTML: contentToolbarTemplate });
window.navigateSample = (window.navigateSample !== undefined) ? window.navigateSample : function () { return; };
var isInitRedirected;
var samplePath = [];
var defaultSamples = [];
var samplesAr = [];
var currentControlID;
var currentSampleID;
var currentControl;
var currencyDropDown;
var cultureDropDown;
var demoSection = ej.base.select('.sb-demo-section');
var newYear= new Date().getFullYear();
var copyRight= document.querySelector('.sb-footer-copyright');
copyRight.innerHTML = "Copyright © 2001 - " + newYear + " Syncfusion<sup>®</sup> Inc.";
ej.base.registerLicense('{SyncfusionJSLicensekey}');

var matchedCurrency = {
    'en': 'USD',
    'de': 'EUR',
    'ar': 'AED',
    'zh': 'CNY',
    'fr-CH': 'CHF'
};

/**
 * Route identifier for the PDF Viewer collaborative-editing sample.
 * The sample appends ?id=<roomId> to the hash query so the URL can be shared.
 * Other samples must not carry that query — see getCleanHash / buildHashWithQuery.
 */
var COLLAB_ROUTE_KEY = 'pdfviewer/collaborative-editing.html';

/**
 * Strips any trailing query string from window.location.hash.
 * Use this whenever the routing/selection code needs the canonical route.
 */
function getCleanHash() {
    var h = window.location.hash || '';
    var q = h.indexOf('?');
    return q > -1 ? h.substring(0, q) : h;
}

/**
 * Returns the raw query string (without leading '?') currently embedded in the hash.
 */
function getHashQuery() {
    var h = window.location.hash || '';
    var q = h.indexOf('?');
    return q > -1 ? h.substring(q + 1) : '';
}

/**
 * Joins a clean hash with the given query string. Returns the clean hash untouched
 * when query is empty.
 */
function buildHashWithQuery(cleanHash, query) {
    if (!query) { return cleanHash; }
    return cleanHash + (cleanHash.indexOf('?') > -1 ? '&' : '?') + query;
}

/**
 * Returns true if the clean (query-stripped) hash points at the collaborative-editing sample.
 */
function isCollaborativeTarget(cleanHash) {
    return cleanHash.indexOf('/' + COLLAB_ROUTE_KEY) > -1;
}

/**
 * Clears the collaborative-editing room id that the collab sample stashes in
 * sessionStorage under `PdfViewerAdapter.activeSessionRoomId`. Called by
 * navigation entry points (search, tree, prev/next) when the user navigates
 * AWAY from the collab sample, so that the next visit generates and surfaces
 * a fresh `?id=` in the URL.
 *
 * sessionStorage is per-tab, so this clear does not leak into other tabs.
 */
function clearCollaborativeRoomId() {
    try {
        window.sessionStorage.removeItem('PdfViewerAdapter.activeSessionRoomId');
    } catch (error) {
        // sessionStorage unavailable (private mode, sandboxed iframes); ignore.
    }
}

/**
 * Convenience wrapper: when navigating AWAY from the collaborative-editing
 * sample (i.e. cleanTargetHash no longer contains COLLAB_ROUTE_KEY), drop
 * the stashed room id so the next visit to collab in this tab generates a
 * fresh session.
 */
function clearCollabRoomIdIfLeaving(cleanTargetHash) {
    if (!isCollaborativeTarget(cleanTargetHash)) {
        clearCollaborativeRoomId();
    }
}

settingsidebar = new ej.navigations.Sidebar({
    position: 'Right', width: '282', zIndex: '1003', showBackdrop: true, type: 'Over', enableGestures: false,
    closeOnDocumentClick: true, close: closeRightSidebar
});

function closeRightSidebar(args) {
  let targetEle = args.event ? args.event.target : null;
  if (targetEle && targetEle.closest('.e-popup')) args.cancel = true;
}
function changeCulture(cul) {
    if (cul === 'ar') {
        changeRtl(true);
    }
    else {
        changeRtl(false);
    }
    if (currencyDropDown) {
        currencyDropDown.value = matchedCurrency[cul];
    } else {
        ej.base.setCurrencyCode(matchedCurrency[cul]);
    }
    ej.base.setCulture(cul);
}
function changeRtl(bool) {
    var elementlist = ej.base.selectAll('.e-control', document.getElementById('control-content'));
    for (var i = 0; i < elementlist.length; i++) {
        var control = elementlist[i];
        if (control.ej2_instances) {
            for (var a = 0; a < control.ej2_instances.length; a++) {
                var instance = control.ej2_instances[a];
                instance.enableRtl = bool;
            }
        }
    }
}
function loadCulture(cul) {
    var ajax = new ej.base.Ajax('./src/common/cldr-data/main/' + cul + '/all.json', 'GET', true);
    if (ej.base.getValue('main.' + cul, ej.base.cldrData)) {
        changeCulture(cul);
    } else {
        ajax.send().then(function (result) {
            ej.base.loadCldr(JSON.parse(result));
            changeCulture(cul);
        });
    }
}

loadCulture('en');
ej.base.L10n.load(window.Locale);
isMobile = window.matchMedia('(max-width:550px)').matches;
if (ej.base.Browser.isDevice || isMobile) {
    if (sidebar) {
        sidebar.destroy();
    }
    sidebar = new ej.navigations.Sidebar({ width: '280px', showBackdrop: true, closeOnDocumentClick: true, enableGestures: false,change:resizeFunction });
    sidebar.appendTo('#left-sidebar');
} else {
    sidebar = new ej.navigations.Sidebar({
        width: '282px', target: document.querySelector('.sb-content '),
        showBackdrop: false,
        closeOnDocumentClick: false,
        enableGestures: false,
        change:resizeFunction
    });
    sidebar.appendTo('#left-sidebar');
}

if (ej.base.Browser.isDevice || isMobile) {
    leftToggle.setAttribute('aria-expanded', 'false');
} else {
    leftToggle.setAttribute('aria-expanded', 'true');
}

function resizeFunction() {
    if (!isMobile && !isTablet) {
        resizeManualTrigger = true;
        setTimeout(cusResize(), 400);
    }
}

function preventTabSwipe(e) {
    if (e.isSwiped) {
        e.cancel = true;
    }
}
function dynamicTab(e) {
    var blockEle = this.element.querySelector('#e-content' + this.tabId + '_' + e.selectedIndex).children[0];
    blockEle.innerHTML = this.items[e.selectedIndex].data;
    blockEle.innerHTML = blockEle.innerHTML.replace(reg,'');
    blockEle.classList.add('sb-src-code');
    if (blockEle) {
        hljs.highlightBlock(blockEle);
    }
}

function renderSbPopups() {
    switcherPopup = new ej.popups.Popup(document.getElementById('sb-switcher-popup'), {
        relateTo: document.querySelector('.sb-header-text-right'),
        position: { X: 'left' },
        collision: { X: 'flip', Y: 'flip' },
        offsetX: 0,
        offsetY: -15,
    });
    themeSwitherPopup = new ej.popups.Popup(document.getElementById('theme-switcher-popup'), {
        offsetY: 2,
        relateTo: document.querySelector('.theme-wrapper'),
        position: { X: 'left', Y: 'bottom' },
        collision: { X: 'flip', Y: 'flip' }
    });

// Initialize AutoComplete
searchPopup = new ej.dropdowns.AutoComplete({
    dataSource: [], // Initialize with an empty data source
    filtering: function (e) {
        if (e.text && e.text.length < 3) {
            return;
        }
        let val = searchInstance.search(e.text, {
            fields: {
                component: { boost: 1 },
                name: { boost: 2 }
            },
            expand: true,
            boolean: 'AND'
        });
        val.map(function (item) {
            item['doc'] = searchInstance.documentStore.docs[item.ref];
        });
        let value = [];
        if (ej.base.Browser.isDevice) {
            for (let file of val) {
                if (file.doc.hideOnDevice !== true) {
                    value = value.concat(file);
                }
            }
        }
        let query = new ej.data.Query().take(10).select('doc');
        let fields = searchInstance.fields;
        let searchValue = ej.base.Browser.isDevice ? value : val;
        e.updateData(searchValue, query, fields);
    },
    placeholder: 'Search here...',
    noRecordsTemplate: '<div class="search-no-record">We’re sorry. We cannot find any matches for your search term.</div>',
    fields: { groupBy: 'doc.component', value: 'doc.uid', text: 'doc.name' },
    highlight: true,
    select: function (e) {
        let data = e.itemData.doc;
        // Build the destination hash from the clean (query-stripped) source hash so a
        // sessionId carried in `?id=…` never leaks into a non-collab sample's URL.
        var cleanHash = '#/' + getCleanHash().split('/')[1] + '/' + data.dir + '/' + data.url + '.html';
        // Preserve the room-id query only when the destination is the collab sample.
        var preserveQuery = isCollaborativeTarget(cleanHash) ? getHashQuery() : '';
        var hashval = buildHashWithQuery(cleanHash, preserveQuery);
        // Leaving the collab sample must drop the cached room id so the next
        // visit (via search, tree, etc.) generates and surfaces a fresh ?id=.
        clearCollabRoomIdIfLeaving(cleanHash);
        searchPopup.hidePopup();
        searchOverlay.classList.add('e-search-hidden');
        if (location.hash !== hashval) {
            sampleOverlay();
            location.hash = hashval;
            setSelectList();
        }
    }
}, inputele);

// Append the AutoComplete to the search element
// searchPopup.appendTo(inputele);
    settingsPopup = new ej.popups.Popup(document.getElementById('settings-popup'), {
        offsetY: 5,
        zIndex: 1001,
        relateTo: settingElement,
        position: { X: 'right', Y: 'bottom' },
        collision: { X: 'flip', Y: 'flip' }
    });
    settingsidebar.appendTo('#right-sidebar');
    if (!isMobile) {
        settingsidebar.hide();
        settingsPopup.hide();
    } else {
        ej.base.select('.sb-mobile-preference').appendChild(ej.base.select('#settings-popup'));
    }
    searchPopup.hidePopup();
    switcherPopup.hide();
    themeSwitherPopup.hide();
    themeDropDown = new ej.dropdowns.DropDownList({
        index: themeCollection.indexOf(selectedTheme.split('-')[0]),
        change: function (e) { switchTheme(e.value); }
    });
    themeDropDown.appendTo('#sb-setting-theme');
    themeModeDropDown = new ej.dropdowns.DropDownList({
        index: (getCleanHash().split('/')[1] && getCleanHash().split('/')[1].includes('-dark')) ? 1 : 0,
        change: function (e) { darkSwitch() }
    });
    themeModeDropDown.appendTo('#sb-theme-mode');
    cultureDropDown = new ej.dropdowns.DropDownList({
        index: 0,
        change: function (e) {
            var value = e.value;
            loadCulture(value);
        }

    });
    currencyDropDown = new ej.dropdowns.DropDownList({
        index: 0,
        change: function (e) { ej.base.setCurrencyCode(e.value); }
    });
    cultureDropDown.appendTo('#sb-setting-culture');
    currencyDropDown.appendTo('#sb-setting-currency');
    contentTab = new ej.navigations.Tab({
        selected: changeTab,
        selecting: preventTabSwipe
    }, '#sb-content');
    sourceTab = new ej.navigations.Tab({
        items: [],
        headerPlacement: 'Bottom',
        cssClass: 'sb-source-code-section',
        selecting: preventTabSwipe,
        created: dynamicTabCreation,
        selected: dynamicTab,
    }, '#sb-source-tab');
    var prevbutton = new ej.buttons.Button({ iconCss: 'sb-icons sb-icon-Previous', cssClass: 'e-flat' }, '#mobile-prev-sample');
    var nextbutton = new ej.buttons.Button({ iconCss: 'sb-icons sb-icon-Next', cssClass: 'e-flat', iconPosition: 'Right' }, '#mobile-next-sample');
    var tabHeader = document.getElementById('sb-content-header');
    tabHeader.appendChild(tabContentToolbar);
    var openNew = new ej.popups.Tooltip({
        content: 'Open in New Window'
    });

    openNew.appendTo('.sb-open-new-wrapper');

    ej.base.select('#right-pane').addEventListener('scroll', function (event) {
        openNew.close();
    });

    // EJ2 Tooltip for the WCAG 2.2 toolbar button (Phase 4, guarded guard preserved in Phase 11).
    var wcagBtn = document.getElementById('wcag-btn');
    if (wcagBtn) {
        var wcagTooltip = new ej.popups.Tooltip({
            content: 'Supports WCAG and Section 508 standards. View the accessibility report for this demo\'s compliance details.',
            position: 'BottomCenter'
        });
        wcagTooltip.appendTo('#wcag-btn');
    }
}

function changeTab(args) {
    if (args.selectedIndex === 2) {
        sourceTab.items = sourceTabItems;
        sourceTab.refresh();
        rendercopycode();
        dynamicTabCreation(sourceTab);
    }
    if (args.selectedItem && args.selectedItem.innerText === 'DEMO') {
        let demoSection = document.getElementsByClassName('sb-demo-section')[0];
        const componentToIgnore = ['tab', 'DocumentEditorContainer'];
        if (demoSection) {
            let elementList = demoSection.getElementsByClassName('e-control e-lib');
            for (let i = 0; i < elementList.length; i++) {
                let instance = elementList[i].ej2_instances;
                if (instance && instance[0] && typeof instance[0].refresh === 'function' && componentToIgnore.indexOf(instance[0].getModuleName()) === -1 && !['rich-text-editor', 'ai-assistview', 'chat-ui'].includes(currentControl)) {
                    instance[0].refresh();
                }
                if (instance && instance[0] && instance[0].getModuleName() !== 'DashboardLayout')
                    break;
            }
        }
    }
}

function dynamicTabCreation(obj) {
    var tabObj;
    if (obj) {
        tabObj = obj;
    } else { tabObj = this; }
    var contentEle = tabObj.element.querySelector('#e-content' + tabObj.tabId + '_' + tabObj.selectedItem);
    if (!contentEle) {
        return;
    }
    var blockEle = tabObj.element.querySelector('#e-content' + tabObj.tabId + '_' + tabObj.selectedItem).children[0];
    blockEle.innerHTML = tabObj.items[tabObj.selectedItem].data;
    blockEle.innerHTML = blockEle.innerHTML.replace(reg,'');
    blockEle.classList.add('sb-src-code');
    if (blockEle) {
        hljs.highlightBlock(blockEle);
    }
}

function setPressedAttribute(ele) {
    var status = ele.classList.contains('active');
    ele.setAttribute('aria-pressed', status ? 'true' : 'false');
}
searchOverlay.addEventListener('click', searchOverlayClick);
function searchOverlayClick() {
    toggleSearchOverlay();
}
function sbHeaderClick(action, preventSearch) {
    if (openedPopup) {
        openedPopup.hide(new ej.base.Animation({ name: 'FadeOut', duration: 300, delay: 0 }));
    }
    if (preventSearch !== true && !searchOverlay.classList.contains('sb-hide')) {
        searchOverlay.classList.add('sb-hide');
        searchButton.classList.remove('active');
        setPressedAttribute(searchButton);
    }
    var curPopup;
    switch (action) {
        case 'changeSampleBrowser':
            curPopup = switcherPopup;
            break;
        case 'changeTheme':
            headerThemeSwitch.classList.toggle('active');
            setPressedAttribute(headerThemeSwitch);
            curPopup = themeSwitherPopup;
            break;
        case 'toggleSettings':
            settingElement.classList.toggle('active');
            setPressedAttribute(settingElement);
            themeDropDown.index = themeCollection.indexOf(selectedTheme);
            curPopup = settingsPopup;
            break;
    }
    if (action === 'closePopup') {
        headerThemeSwitch.classList.remove('active');
        settingElement.classList.remove('active');
        setPressedAttribute(headerThemeSwitch);
        setPressedAttribute(settingElement);
    }
    if (curPopup && curPopup !== openedPopup) {
        curPopup.show(new ej.base.Animation({ name: 'FadeIn', duration: 400, delay: 0 }));
        openedPopup = curPopup;
    } else {
        openedPopup = null;
    }
    prevAction = action;
}

function toggleSearchOverlay() {
    sbHeaderClick('closePopup', true);
    inputele.value = '';
    searchPopup.hidePopup();
    searchButton.classList.toggle('active');
    setPressedAttribute(searchButton);
    searchOverlay.classList.toggle('sb-hide');
    if (!searchOverlay.classList.contains('sb-hide')) {
        inputele.focus();
    }
}

function changeTheme(e) {
  var target = ej.base.closest(e.target, 'li');
  if (!target || !target.id) return;

  var themeName = target.id;

  //Switch theme via hash logic
  switchTheme(themeName);

  //Update image editor component if present
  var imageEditorElem = document.querySelector(".e-image-editor");
  if (imageEditorElem) {
    var imageEditor = ej.base.getComponent(imageEditorElem, 'image-editor');
    if (imageEditor) {
      imageEditor.theme = themeName;
    }
  }
}

function switchTheme(theme) {
  var hash = getCleanHash().split('/');
  var currentTheme = hash[1] || '';

  // Append -dark if current theme was dark and the new one isn't ignored
  var isDarkMode = currentTheme.includes('-dark');
  if (isDarkMode && darkIgnore.indexOf(theme) === -1 && !theme.includes('-dark')) {
    theme += '-dark';
  }

  // Avoid redundant updates
  if (currentTheme !== theme) {
    //Normalize to bootstrap5 in URL, loading handled internally as bootstrap5.3
    hash[1] = theme === 'bootstrap5.3' ? 'bootstrap5' :
              theme === 'bootstrap5.3-dark' ? 'bootstrap5-dark' :
              theme;
    var newHash = buildHashWithQuery(hash.join('/'), isCollaborativeTarget(getCleanHash()) ? getHashQuery() : '');
    location.hash = newHash;
  }
}

var themeSwitched = false;
if (themeDarkButton) {
  themeDarkButton.addEventListener('click', darkSwitch);
}

function darkSwitch() {
  var hash = getCleanHash().split('/');
  var currentTheme = hash[1] || 'tailwind3';

  // Normalize Bootstrap alias
  var normalizedTheme = currentTheme.replace('bootstrap5.3', 'bootstrap5');
  var baseTheme = normalizedTheme.replace('-dark', '');
  var isCurrentlyDark = normalizedTheme.includes('-dark');

  // Toggle dark/light
  var newTheme = isCurrentlyDark
    ? baseTheme
    : darkIgnore.indexOf(baseTheme) === -1
      ? baseTheme + '-dark'
      : baseTheme;

  // Update hash with alias (not internal theme name)
  hash[1] = newTheme;
  var newHash = buildHashWithQuery(hash.join('/'), isCollaborativeTarget(getCleanHash()) ? getHashQuery() : '');
  location.hash = newHash;
  themeSwitched = true;
}

function onsearchInputChange(e) {
    if (e.keyCode === 27 || e.keyCode === 13) {
        toggleSearchOverlay();
    }
    var searchString = e.target.value;
    if (searchString.length <= 2) {
        searchPopup.hidePopup();
        return;
    }
    var val = [];
    val = searchInstance.search(searchString, {
        fields: {
            component: { boost: 1 },
            name: { boost: 2 }
        },
        expand: true,
        boolean: 'AND'
    });
    var value = [];
    if (ej.base.Browser.isDevice) {
        for (var j = 0; j < val.length; j++) {
            if (val[j].doc.hideOnDevice !== true) {
                value = value.concat(val);
            }
        }
    }
    
}

function highlight(searchString, listElement) {
    var regex = new RegExp(searchString.split(' ').join('|'), 'gi');
    var contentElements = ej.base.selectAll('.e-list-item .e-text-content .e-list-text', listElement);
    for (var i = 0; i < contentElements.length; i++) {
        var spanText = ej.base.select('.sb-highlight', contentElements[i]);
        if (spanText) {
            contentElements[i].innerHTML = contentElements[i].text;
        }
        contentElements[i].innerHTML = contentElements[i].innerHTML.replace(regex, function (matched) {
            return '<span class="sb-highlight">' + matched + '</span>';
        });
    }
}

function setMouseOrTouch(e) {
    var ele = ej.base.closest(e.target, '.sb-responsive-items');
    var switchType = ele.id;
    changeMouseOrTouch(switchType);
    sbHeaderClick('closePopup');
    localStorage.setItem('input-mode', switchType);
    location.reload();
}

function onNextButtonClick(arg) {
    addSampleList(samplesList);
    sampleOverlay();
    var curSampleUrl = getCleanHash();
    var inx = samplesAr.indexOf(curSampleUrl);
    if (inx !== -1 && inx + 1 < samplesAr.length) {
        var prevhref = samplesAr[inx];
        var curhref = samplesAr[inx + 1];
        // Preserve the room-id query only when the destination is the collab sample.
        // When leaving collab, drop the cached room id so a fresh one is generated
        // the next time the user enters collab from this tab.
        var preserveQuery = isCollaborativeTarget(curhref) ? getHashQuery() : '';
        clearCollabRoomIdIfLeaving(curhref);
        location.href = buildHashWithQuery(curhref, preserveQuery);
    }
    window.hashString = location.hash;
    setSelectList();
}

function onPrevButtonClick(arg) {
    addSampleList(samplesList);
    sampleOverlay();
    var curSampleUrl = getCleanHash();
    var inx = samplesAr.indexOf(curSampleUrl);
    if (inx !== -1 && inx > 0) {
        var prevhref = samplesAr[inx];
        var curhref = samplesAr[inx - 1];
        var preserveQuery = isCollaborativeTarget(curhref) ? getHashQuery() : '';
        clearCollabRoomIdIfLeaving(curhref);
        location.href = buildHashWithQuery(curhref, preserveQuery);
    }
    window.hashString = location.hash;
    setSelectList();
}
function addSampleList(samplesList) {
  samplesAr = [];       // Reset global sample index
  samplePath = [];      // Reset sample paths
  defaultSamples = {};  // Reset default samples map

  if (!Array.isArray(samplesList)) {
    console.warn("Invalid or undefined samplesList passed to addSampleList.");
    return;
  }

  for (var i = 0; i < samplesList.length; i++) {
    var node = samplesList[i];
    if (!node || !node.directory || !Array.isArray(node.samples) || node.samples.length === 0) {
      continue; // Skip invalid or empty entries
    }

    var control = node.directory;
    var firstSample = node.samples[0];
    defaultSamples[control] = control + '/' + firstSample.url + '.html';

    // Sort samples using ej.DataManager
    var dataManager = new ej.data.DataManager(node.samples);
    var sortedSamples = dataManager.executeLocal(new ej.data.Query().sortBy('order', 'ascending'));

    for (var j = 0; j < sortedSamples.length; j++) {
      var sample = sortedSamples[j].url;
      samplePath.push(control + '/' + sample);

      var selectedTheme = getCleanHash().split('/')[1] || getThemeDefault();
      var urlString = '/' + selectedTheme + '/' + control + '/' + sample + '.html';
      samplesAr.push('#' + urlString);
    }
  }
}

function processResize(e) {
    var toggle = sidebar.isOpen;

    isMobile = window.matchMedia('(max-width:550px)').matches;
    isTablet = window.matchMedia('(min-width:550px) and (max-width: 850px)').matches;
    if (isTablet) {
        resizeManualTrigger = false;
    }

    if (resizeManualTrigger || (isMobile && ej.base.select('#right-sidebar').classList.contains('sb-hide'))) {
        return;
    }
    isTablet = window.matchMedia('(min-width:550px) and (max-width: 850px)').matches;
    isPc = window.matchMedia('(min-width:850px)').matches;
    processDeviceDependables();
    setLeftPaneHeight();
    var leftPane = ej.base.select('.sb-left-pane');
    var rightPane = ej.base.select('.sb-right-pane');
    var footer = ej.base.select('.sb-footer-left');
    var pref = ej.base.select('#settings-popup');

    if (toggle && !isPc) {
        toggleLeftPane();
    }
    if (isMobile || isTablet) {
        sidebar.target = null;
        sidebar.showBackdrop = true;
        sidebar.closeOnDocumentClick = true;
        ej.base.select('.sb-left-footer-links').appendChild(footer);

        if (isVisible('.sb-mobile-overlay')) {
            removeMobileOverlay();
        }

        if (!pref.parentElement.classList.contains('sb-mobile-preference')) {
            ej.base.select('.sb-mobile-preference').appendChild(pref);
            settingsPopup.show();
        }
        var propPanel = ej.base.select('#control-content .property-section');
        if (propPanel) {
            ej.base.select('.sb-mobile-prop-pane').appendChild(propPanel);
            ej.base.select('.sb-mobile-setting').classList.remove('sb-hide');
        }
        if (isVisible('.sb-mobile-overlay')) {
            removeMobileOverlay();
        }
    }
    if (isPc) {
        sidebar.target = document.querySelector('.sb-content ');
        sidebar.showBackdrop = false;
        sidebar.closeOnDocumentClick = false;
        ej.base.select('.sb-footer').appendChild(footer);
        if (isVisible('.sb-mobile-overlay')) {
            removeMobileOverlay();
        }

        if (isPc && !ej.base.Browser.isDevice && isVisible('.sb-left-pane')) {
            rightPane.classList.remove('control-fullview');
        }
        if (pref.parentElement.classList.contains('sb-mobile-preference')) {
            ej.base.select('#sb-popup-section').appendChild(pref);
            settingsidebar.hide();
            settingsPopup.hide();
        }
        var mobilePropPane = ej.base.select('.sb-mobile-prop-pane .property-section');
        if (mobilePropPane) {
            ej.base.select('#control-content').appendChild(mobilePropPane);
        }
        if (!ej.base.select('.sb-mobile-right-pane').classList.contains('sb-hide')) {
            toggleRightPane();
        }
    }
    const spreadsheetControl = rightPane && rightPane.querySelector('.e-control.e-spreadsheet');
    if (spreadsheetControl) {
        const ssObject = ej.base.getComponent(spreadsheetControl, 'spreadsheet');
        if (ssObject) {
            ssObject.resize();
        }
    }

}

function resetInput(arg) {
    arg.preventDefault();
    arg.stopPropagation();
    document.getElementById('search-input').value = '';
    document.getElementById('search-input-wrapper').setAttribute('data-value', '');
    searchPopup.hidePopup();
}
function bindEvents() {
    document.getElementById('sb-switcher').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        sbHeaderClick('changeSampleBrowser');
    });
    document.getElementById('sb-switcher').addEventListener('keydown', function (e) {
        if (e.keyCode === 'Enter' || e.keyCode === ' ') {
            sbHeaderClick('changeSampleBrowser');
        }
    });
    ej.base.select('.sb-header-text-right').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        sbHeaderClick('changeSampleBrowser');
    });
    headerThemeSwitch.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        sbHeaderClick('changeTheme');
    });
    headerThemeSwitch.addEventListener('keydown', function (e) {
        if (e.keyCode === 'Enter' || e.keyCode === ' ') {
            sbHeaderClick('changeTheme');
        }
    });
    themeList.addEventListener('click', changeTheme);
    document.addEventListener('click', sbHeaderClick.bind(this, 'closePopup'));
    settingElement.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        sbHeaderClick('toggleSettings');
    });
    settingElement.addEventListener('keydown', function (e) {
        if (e.keyCode === 'Enter' || e.keyCode === ' ') {
            sbHeaderClick('toggleSettings');
        }
     });
    searchButton.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        toggleSearchOverlay();
    });
    searchButton.addEventListener('keydown', function (e) {
        if (e.keyCode === 'Enter' || e.keyCode === ' ') {
            toggleSearchOverlay();
        }
    });
    document.getElementById('settings-popup').addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
    });
    inputele.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
    });
    inputele.addEventListener('keyup', onsearchInputChange);
    setResponsiveElement.addEventListener('click', setMouseOrTouch);
    ej.base.select('#sb-left-back').addEventListener('click', showAllControls);
    ej.base.select('#sb-left-back').addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            showAllControls();
        }
    });
    leftToggle.addEventListener('click', toggleLeftPane);
    leftToggle.addEventListener('keydown', (e) => {
        if (e.keyCode === 'Enter' || e.keyCode === ' ') {
            toggleLeftPane();
        }
    });
    ej.base.select('.sb-mobile-overlay').addEventListener('click', toggleMobileOverlay);
    ej.base.select('.sb-header-settings').addEventListener('click', viewMobilePrefPane);
    ej.base.select('.sb-mobile-setting').addEventListener('click', viewMobilePropPane);
    resetSearch.addEventListener('click', resetInput);
    document.getElementById('open-plnkr').addEventListener('click', function () {
        var plnkrForm = ej.base.select('#stack-form');
        if (plnkrForm) {
            plnkrForm.submit();
        }
    });
    document.getElementById('switch-sb').addEventListener('click', function (e) {
        var target = ej.base.closest(e.target, 'li');
        if (target) {
            var anchor = target.querySelector('a');
            if (anchor) {
                anchor.click();
            }
        }
    });
    // Mobile navigation listeners (Phase 5A): desktop #prev-sample/#next-sample removed in Phase 5.
    ej.base.select('#mobile-next-sample').addEventListener('click', onNextButtonClick);
    ej.base.select('#mobile-prev-sample').addEventListener('click', onPrevButtonClick);
    window.addEventListener('resize', processResize);
    ej.base.select('.sb-right-pane').addEventListener('click', function () {
        if (isTablet && isLeftPaneOpen()) {
            toggleLeftPane();
        }
    });
    // ej.base.select('.copycode').addEventListener('click', copyCode);

    // Phase 4/11: WCAG 2.2 toolbar button delegates to the existing runAxeReport()
    // accessibility workflow. Guarded so the absence of the button (e.g. on /pdf/ routes
    // where index.html hides it) does not throw.
    var wcagBtn = document.getElementById('wcag-btn');
    if (wcagBtn) {
        wcagBtn.addEventListener('click', () => { window.runAxeReport(); });
    }
}

function copyCode() {
    var copyElem = ej.base.select('.' + cBlock[sourceTab.selectedItem]);
    var textArea = ej.base.createElement('textArea');
    textArea.textContent = copyElem.textContent.trim();
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    ej.base.detach(textArea);
    ej.base.select('.copy-tooltip').ej2_instances[0].close();
}
function rendercopycode() {
    var ele = ej.base.createElement('div', { className: 'copy-tooltip', innerHTML: '<div class="e-icons copycode"></div>' });
    document.getElementById('sb-source-tab').appendChild(ele);
    ej.base.select('.copycode').addEventListener('click', copyCode);
    var copiedTooltip = new ej.popups.Tooltip({ content: 'Copied to clipboard ', position: 'BottomCenter', opensOn: 'Click', closeDelay: 500 }, '.copy-tooltip');
}


function setSbLink() {
    var hrefLink = getCleanHash().split('/').slice(2);
    var component = hrefLink[0];
    var ej2PlatformHash = `#/${selectedTheme}/${hrefLink.join('/')}`;
    if (ej2PlatformHash.endsWith('.html')) {
        ej2PlatformHash = ej2PlatformHash.replace('.html', '');
    }
    var sdkPlatforms = { angular: 'angular', nextjs: 'nextjs',  react: 'react', vue: 'vue', typescript: 'javascript', aspnetcore: 'asp-net-core',
            aspnetmvc: 'asp-net-mvc', blazor: 'blazor-server' };
    var baseUrl = location.href.split('#')[0];
    if (baseUrl.endsWith('javascript-es5/')) {
        baseUrl = baseUrl.replace('javascript-es5/', '');
    } else {
        const components = { 'spreadsheet': 'spreadsheet-editor', 'pdf': 'pdf', 'excel': 'excel', 'pdfviewer': 'pdf-viewer', 'word': 'word', 'document-editor': 'docx-editor','powerpoint': 'powerpoint','pptx-editor': 'pptx-editor' };
        baseUrl = `https://document.syncfusion.com/demos/${components[component]}/`;
    }
    for (var i = 0, len = sbArray.length; i < len; i++) {
        var sb = sbArray[i];
        var ele = ej.base.select('#' + sb);
        var sampleUrl = `${baseUrl}${sdkPlatforms[sb]}/`;
        // Hide unsupported platform links when component is PDF or Excel or Word
        if ((component === 'pdf' || component === 'excel' || component === 'word' || component === 'powerpoint') && ['angular', 'react', 'vue', 'typescript'].indexOf(sb) === -1) {
            if (ele) {
                ele.parentElement.style.display = 'none';
            }
            continue;
        }
        // For Document Processing libraries redirect platform links to (e.g. https://document.syncfusion.com/demos/document-library/react/).
        if ((component === 'pdf' || component === 'word' || component === 'excel' || component === 'powerpoint') && ['angular', 'react', 'vue', 'typescript'].indexOf(sb) !== -1) {
            sampleUrl = `https://document.syncfusion.com/demos/document-library/${sdkPlatforms[sb]}/`;
            let sampleHash = ej2PlatformHash;

            if ( sb !== 'typescript' && (component === 'pdf' || component === 'word')) {
                sampleHash = sampleHash.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
            }
            sampleUrl += sampleHash;

            if (sb === 'typescript' || sb === 'vue') {
                sampleUrl += '.html';
            }
            if (ele) {
                ele.href = sampleUrl;
            }
            continue;
        }
        if ((component === 'pptx-editor') && ['angular', 'react', 'vue', 'typescript', 'aspnetcore', 'aspnetmvc'].indexOf(sb) === -1) {
             if (ele) {
                ele.parentElement.style.display = 'none';
            }
            continue;
        }
        if (sb === 'aspnetcore') {
            sampleUrl += `${component === 'document-editor' ? 'documenteditor' : (component === 'pptx-editor' ? 'pptxeditor' : component)}/default`;
            if (component === 'spreadsheet') {
                sampleUrl += 'functionalities';
            }
            else if (component === 'pdf') {
                sampleUrl='https://document.syncfusion.com/demos/javascriptpdf/default';
            }
			else if (component === 'word') {
                sampleUrl='https://document.syncfusion.com/demos/javascriptword/helloWorld';
            }
            else if (component === 'powerpoint') {
                sampleUrl='https://document.syncfusion.com/demos/javascriptpowerpoint/createPresentation';
            }
        } else if (sb === 'aspnetmvc') {
            sampleUrl += component === 'document-editor' ? 'documenteditor' : (component === 'pptx-editor' ? 'pptxeditor' : component);
            if (component === 'pdfviewer' || component === 'pptx-editor') {
                sampleUrl += '/default';
            } else {
                sampleUrl += '/defaultfunctionalities';
            }
        } else if (sb === 'blazor') {
            if (component === 'spreadsheet') {
                sampleUrl += 'spreadsheet/overview';
            } else {
                if (component === 'pdfviewer') {
                    sampleUrl += 'default';
                } else if(component === 'document-editor'){
                    sampleUrl += 'document-editor';
                    sampleUrl += '/default-functionalities';
                }else{
                    sampleUrl += 'pptx-editor';
                    sampleUrl += '/default';
                }
            }
        } else if (sb === 'nextjs') {
            var nextjsPlatformHash = `${selectedTheme}/${hrefLink.join('/')}`;
            if (nextjsPlatformHash.endsWith('.html')) {
                nextjsPlatformHash = nextjsPlatformHash.replace('.html', '');
            }
            sampleUrl += nextjsPlatformHash;
        } else {
            sampleUrl += ej2PlatformHash;
            if (sb === 'typescript' || sb === 'vue') {
                sampleUrl += '.html';
            }
        }
        ele.href = sampleUrl;
    }
}

function changeMouseOrTouch(str) {
    var activeEle = setResponsiveElement.querySelector('.active');
    if (activeEle) {
        activeEle.classList.remove('active');
    }
    if (str === 'mouse') {
        document.body.classList.remove('e-bigger');
    } else {
        document.body.classList.add('e-bigger');
    }
    setResponsiveElement.querySelector('#' + str).classList.add('active');
}

function loadTheme(theme) {
  var body = document.body;

  // Alias conversion for Bootstrap theme
  var internalTheme = theme;
  if (theme === 'bootstrap5') internalTheme = 'bootstrap5.3';
  else if (theme === 'bootstrap5-dark') internalTheme = 'bootstrap5.3-dark';

  // Remove previous theme classes
  for (var i = 0; i < themeCollection.length; i++) {
    body.classList.remove(themeCollection[i]);
    body.classList.remove(themeCollection[i] + '-dark');
  }
  body.classList.remove('e-dark-mode');

  // Add new theme classes
  body.classList.add(internalTheme);
  if (internalTheme.includes('-dark')) {
    body.classList.add('e-dark-mode');
  }

  // Hide dark toggle if unsupported
  if (darkIgnore.indexOf(theme) !== -1) {
    if (themeDarkButton) themeDarkButton.style.display = "none";
    var mobileSwitch = document.getElementById("mobiledarkswitch");
    if (mobileSwitch) mobileSwitch.style.display = "none";
  }

  // Visual updates for theme selector
  if (!isMobile && themeList) {
    var isDark = theme.includes('-dark');
    var activeItem = themeList.querySelector('.active');
    if (activeItem) activeItem.classList.remove('active');

    var normalizedId = theme.replace('-dark', '');
    var newActive = themeList.querySelector('#' + normalizedId);
    if (newActive) newActive.classList.add('active');

    if (darkButton) darkButton.innerHTML = isDark ? "LIGHT" : "DARK";
    var darkIcon = document.getElementById("dark-icon");
    var lightIcon = document.getElementById("light-icon");
    if (darkIcon) darkIcon.style.display = isDark ? "none" : "inline-block";
    if (lightIcon) lightIcon.style.display = isDark ? "inline-block" : "none";
  }

  // Load theme CSS
  var link = document.getElementById('themelink');
  if (link) {
    link.setAttribute('href', './dist/' + internalTheme + '.css');
  }

  // Confirm theme CSS is loaded
  var ajax = new ej.base.Ajax('./dist/' + internalTheme + '.css', 'GET', true);
  ajax.send().then(function () {
    selectedTheme = theme;

    // App Initialization
    renderLeftPaneComponents();
    renderSbPopups();
    bindEvents();

    processDeviceDependables();
    addRoutes(samplesList);
    routeDefault();

    if (isTablet && isLeftPaneOpen()) {
      toggleLeftPane();
    }

    // Search Index Setup
    if (window.searchIndex && typeof window.searchIndex.version !== 'undefined') {
      elasticlunr.clearStopWords();
      searchInstance = elasticlunr.Index.load(window.searchIndex);
    }

    // Routing Initialization
    hasher.initialized.add(parseHash);
    hasher.changed.add(parseHash);
    hasher.init();

    // Phase 4: the legacy `.sf-axe-section` banner was replaced with the
    // WCAG 2.2 toolbar button (Phase 11). The old `toggleAxeMessageVisibility`
    // helper was removed along with the banner; nothing to invoke here.

    if (reloadPageForRedirection) {
      window.location.reload();
    }
  });
}
const doControls = ["chart", "three-dimension-chart", "circular-3d-chart", "stock-chart", "arc-gauge", "circular-gauge", "diagram",
    "heatmap", "linear-gauge", "maps", "range-navigator", "smith-chart", "barcode", "sparkline", "treemap", "bullet-chart", "kanban"];

// components rerendering for every dark/light toggle
function refreshSamples() {
    const currentControl = getCleanHash().split('/')[2];
    if (doControls.includes(currentControl)) {
        if (demo) {
            const controls = demo.getElementsByClassName('e-control e-lib');
            for (let i = 0; i < controls.length; i++) {
                const instance = controls[i].ej2_instances;
                if (instance && typeof instance[0].refresh === 'function') {
                    instance[0].refresh();
                }
            }
        }
    }
}
function changeBodyClass(darkTheme) {
  // Normalize bootstrap5 to bootstrap5.3
  if (darkTheme.includes('bootstrap5') && !darkTheme.includes('bootstrap5.3')) {
    darkTheme = darkTheme.replace('bootstrap5', 'bootstrap5.3');
  }

  // Load updated CSS file
  loadThemeLinkCss(darkTheme);

  // Replace body theme class
  if (document.body.classList.length > 1) {
    document.body.classList.replace(document.body.classList[1], darkTheme);
  } else {
    document.body.classList.add(darkTheme);
  }

  var isDark = darkTheme.includes('-dark');

  if (isDark) {
    document.body.classList.add('e-dark-mode');
    if (darkButton) darkButton.innerHTML = "LIGHT";
    var lightIcon = document.getElementById('light-icon');
    var darkIcon = document.getElementById('dark-icon');
    if (lightIcon) lightIcon.style.display = 'inline-block';
    if (darkIcon) darkIcon.style.display = 'none';
    darkTheme = darkTheme.includes('bootstrap5.3') ? 'bootstrap5-dark' : darkTheme;
  } else {
    document.body.classList.remove('e-dark-mode');
    if (darkButton) darkButton.innerHTML = "DARK";
    var lightIcon = document.getElementById('light-icon');
    var darkIcon = document.getElementById('dark-icon');
    if (lightIcon) lightIcon.style.display = 'none';
    if (darkIcon) darkIcon.style.display = 'inline-block';
    darkTheme = darkTheme.includes('bootstrap5.3') ? 'bootstrap5' : darkTheme;
  }

  // Save theme state
  selectedTheme = darkTheme;
  setThemeDefault(darkTheme);
  refreshSamples();
}

function loadThemeLinkCss(theme) {
  var linkEl = document.getElementById('themelink');
  if (linkEl) {
    linkEl.setAttribute('href', './dist/' + theme + '.css');
  }
}
function toggleMobileOverlay() {

    if (!ej.base.select('.sb-mobile-right-pane').classList.contains('sb-hide')) {
        toggleRightPane();
    }
}

function removeMobileOverlay() {
    ej.base.select('.sb-mobile-overlay').classList.add('sb-hide');
}

function isLeftPaneOpen() {
    return sidebar.isOpen;
}

function isVisible(elem) {
    return !ej.base.select(elem).classList.contains('sb-hide');
}

function setLeftPaneHeight() {
    var leftPane = ej.base.select('.sb-left-pane');
    leftPane.style.height = isMobile ? (document.body.offsetHeight + 'px') : '';
}

function toggleLeftPane() {
    var reverse = sidebar.isOpen;
    ej.base.select('#left-sidebar').classList.remove('sb-hide');
    leftToggle.setAttribute('aria-expanded', (!reverse).toString());
    if (!reverse) {
        leftToggle.classList.add('toggle-active');
    } else {
        leftToggle.classList.remove('toggle-active');
    }

    if (sidebar) {
        reverse = sidebar.isOpen;
        if (reverse) {
            sidebar.hide();
        } else {
            sidebar.show();
        }
    }

}

function cusResize() {
    var event;
    if (typeof (Event) === 'function') {
        event = new Event('resize');
    } else {
        event = document.createEvent('Event');
        event.initEvent('resize', true, true);
    }
    window.dispatchEvent(event);
}

function toggleRightPane() {
    themeDropDown.index = themeCollection.indexOf(selectedTheme);
    ej.base.select('#right-sidebar').classList.remove('sb-hide');
    if (isMobile) {
        settingsidebar.toggle();
    }
}


function viewMobilePrefPane() {
    ej.base.select('.sb-mobile-prop-pane').classList.add('sb-hide');
    ej.base.select('.sb-mobile-preference').classList.remove('sb-hide');
    toggleRightPane();
}

function viewMobilePropPane() {
    ej.base.select('.sb-mobile-preference').classList.add('sb-hide');
    ej.base.select('.sb-mobile-prop-pane').classList.remove('sb-hide');
    toggleRightPane();
}

function getSampleList() {
    if (ej.base.Browser.isDevice) {
        var tempList = ej.base.extend([], window.samplesList);
        var sampleList = [];
        for (var i = 0; i < tempList.length; i++) {
            var temp = tempList[i];
            if (temp.hideOnDevice == true) {
                continue;
            }
            var data = new ej.data.DataManager(temp.samples);
            temp.samples = data.executeLocal(new ej.data.Query().where('hideOnDevice', 'notEqual', true));
            sampleList = sampleList.concat(temp);
        }
        return sampleList;
    }
    return window.samplesList;
}

function renderLeftPaneComponents() {
    samplesTreeList = getTreeviewList(samplesList);
    var sampleTreeView = new ej.navigations.TreeView({
        fields: {
            dataSource: samplesTreeList,
            id: 'id',
            parentID: 'pid',
            text: 'name',
            hasChildren: 'hasChild',
            htmlAttributes: 'url'
        },
        selectedNodes: getDocumentLibraryNodeIds(),
        nodeClicked: controlSelect,
        nodeTemplate: '<div><span class="tree-text">${name}</span>' +
            '${if(type === "update")}<span class="e-badge sb-badge e-samplestatus ${type} tree tree-badge">Updated</span>' +
            '${else}${if(type)}<span class="e-badge sb-badge e-samplestatus ${type} tree tree-badge">${type}</span>${/if}${/if}</div>'
    }, '#controlTree');
    var controlList = new ej.lists.ListView({
        dataSource: controlSampleData[getCleanHash().split('/')[2]] || controlSampleData.grid,
        fields: { id: 'uid', text: 'name', groupBy: 'order', htmlAttributes: 'data' },
        select: controlSelect,
        template: '<div class="e-text-content ${if(type)}e-icon-wrapper${/if}"> <span class="e-list-text">${name}' +
            '</span>${if(type === "update")}<span class="e-badge sb-badge e-samplestatus ${type}">Updated</span>' +
            '${else}${if(type)}<span class="e-badge sb-badge e-samplestatus ${type}">${type}</span>${/if}${/if}' +
            '${if(directory)}<div class="e-icons e-icon-collapsible"></div>${/if}</div>',
        groupTemplate: '${if(items[0]["category"])}<div class="e-text-content">' +
            '<span class="e-list-text">${items[0].category}</span>' +
            '</div>${/if}',
        actionComplete: setSelectList
    }, '#controlList');
}

function getTreeviewList(list) {
    var id;
    var pid;
    var tempList = [];
    var category = '';
    for (var i = 0; i < list.length; i++) {
        if (category !== list[i].category) {
            category = list[i].category;
            tempList = tempList.concat({ id: i + 1, name: list[i].category, hasChild: true, expanded: true });
            pid = i + 1;
            id = pid;
        }
        id += 1;
        tempList = tempList.concat({
            id: id,
            pid: pid,
            name: list[i].name,
            type: list[i].type,
            url: {
                'data-path': '/' + list[i].directory + '/' + list[i].samples[0].url + '.html',
                'control-name': list[i].directory,
            }
        });
        controlSampleData[list[i].directory] = getSamples(list[i].samples);
    }
    return tempList;
}

function getSamples(samples) {
    var tempSamples = [];
    for (var i = 0; i < samples.length; i++) {
        tempSamples[i] = samples[i];
        tempSamples[i].data = { 'sample-name': samples[i].url, 'data-path': '/' + samples[i].dir + '/' + samples[i].url + '.html' };
    }
    return tempSamples;
}

function showAllControls() {
    var controlTree = document.getElementById('controlTree');
    var controlList = document.getElementById('controlList');
    var leftPane = document.querySelector('.sb-left-pane');
    if (controlTree) {
        controlTree.querySelectorAll('[control-name], .e-list-item.e-level-1').forEach(function (item) {
            item.classList.remove('sdk-hidden', 'sdk-parent-hidden');
        });
    }
    if (leftPane) {
        leftPane.classList.remove('sdk-filter-active');
    }
    if (controlList) {
        controlList.querySelectorAll('.e-list-item, .e-list-group-item').forEach(function (item) {
            item.classList.remove('sdk-hidden', 'sdk-sample-hidden', 'sdk-group-hidden');
        });
    }
    selectDocumentLibraryControl();
    if (controlTree && controlTree.style.display === 'none') {
        showHideControlTree();
    }
}

function getDocumentLibraryNodeIds() {
    var controlName = getCleanHash().split('/')[2];
    if (documentLibraryControls.indexOf(controlName) === -1) {
        return [];
    }
    var selectedControl = samplesTreeList.find(function (item) { return item.url && item.url['control-name'] === controlName; });
    return selectedControl ? [String(selectedControl.id)] : [];
}

function selectDocumentLibraryControl() {
    var treeElement = document.getElementById('controlTree');
    var treeView = treeElement.ej2_instances[0];
    treeView.selectedNodes = getDocumentLibraryNodeIds();
    treeView.dataBind();
}

function updateAllControlsButton() {
    var button = document.getElementById('sb-left-back');
    var controlTree = document.getElementById('controlTree');
    var controlSamples = document.getElementById('controlSamples');
    var controlName = getCleanHash().split('/')[2] || 'pdfviewer';
    var isDocumentLibrarySample = documentLibraryControls.indexOf(controlName) !== -1;
    var isSampleListVisible = controlTree.style.display === 'none';
    var isVisible = isDocumentLibrarySample && isSampleListVisible;
    button.classList.toggle('sb-document-library-back-visible', isVisible);
    button.setAttribute('aria-hidden', isVisible ? 'false' : 'true');
    button.tabIndex = isVisible ? 0 : -1;
    controlSamples.classList.toggle('sb-document-library-samples', isVisible);
}

function controlSelect(arg) {
    var path = (arg.node || arg.item).getAttribute('data-path');
    var curHashCollection = '/' + getCleanHash().split('/').slice(2).join('/');
    if (path) {
        controlListRefresh(arg.node || arg.item);
        if (arg.node) {
            var selectedControlName = arg.node.getAttribute('control-name');
            var activeControlName = getCleanHash().split('/')[2];
            if (selectedControlName && selectedControlName === activeControlName && documentLibraryControls.indexOf(selectedControlName) !== -1) {
                return;
            }
        }
        if (path !== curHashCollection) {
            sampleOverlay();
            var theme = getCleanHash().split('/')[1] || getThemeDefault();
            if (arg.item && ((isMobile && !ej.base.select('#left-sidebar').classList.contains('sb-hide')) ||
                ((isTablet || (ej.base.Browser.isDevice && isPc)) && isLeftPaneOpen()))) {
                toggleLeftPane();
            }
            // Preserve the room-id query only when the destination is the collab sample.
            // The sample stores the room id in sessionStorage, so we intentionally
            // never clear it on navigation — leaving and returning reuses the same id.
            var targetHash = '#/' + theme + path;
            var preserveQuery = isCollaborativeTarget(targetHash) ? getHashQuery() : '';
            var finalHash = buildHashWithQuery(targetHash, preserveQuery);
            clearCollabRoomIdIfLeaving(targetHash);
            window.hashString = finalHash;
            setTimeout(function () { location.hash = finalHash; }, 600);
        }
    }
}

function controlListRefresh(ele) {
    var samples = controlSampleData[ele.getAttribute('control-name')];
    if (samples) {
        var listView = ej.base.select('#controlList').ej2_instances[0];
        listView.dataSource = samples;
        showHideControlTree();
    }
}

function showHideControlTree() {
    var controlTree = ej.base.select('#controlTree');
    var controlList = ej.base.select('#controlSamples');
    var reverse = ej.base.select('#controlTree').style.display === 'none';
    if (reverse) {
        viewSwitch(controlList, controlTree, reverse);

    } else {
        viewSwitch(controlTree, controlList, reverse);
    }
}

function viewSwitch(from, to, reverse) {
    var anim = new ej.base.Animation({ duration: 500, timingFunction: 'ease' });
    var controlTree = ej.base.select('#controlTree');
    var controlList = ej.base.select('#controlList');
    controlTree.style.overflowY = 'hidden';
    controlList.classList.remove('e-view');
    controlList.classList.remove('sb-control-list-top');
    controlList.classList.add('sb-adjust-juggle');
    to.style.display = '';
    anim.animate(from, {
        name: reverse ? 'SlideRightOut' : 'SlideLeftOut',
        end: function () {
            controlTree.style.overflowY = 'auto';
            from.style.display = 'none';
            controlList.classList.add('e-view');
            controlList.classList.add('sb-control-list-top');
            controlList.classList.remove('sb-adjust-juggle');
            updateAllControlsButton();
        }
    });
    anim.animate(to, { name: reverse ? 'SlideLeftIn' : 'SlideRightIn' });
}

function setSelectList() {
    var hString = window.hashString || getCleanHash();
    var hash = hString.split('/');
    var list = ej.base.select('#controlList').ej2_instances[0];
    var control = ej.base.select('[control-name="' + hash[2] + '"]');
    if (control) {
        var data = list.dataSource;
        var samples = controlSampleData[control.getAttribute('control-name')];
        if (JSON.stringify(data) !== JSON.stringify(samples)) {
            list.dataSource = samples;
            list.dataBind();
        }
        var selectSample = ej.base.select('[sample-name="' + hash.slice(-1)[0].split('.html')[0] + '"]');
        if (selectSample) {
            if (ej.base.select('#controlTree').style.display !== 'none') {
                showHideControlTree();
            }
            list.selectItem(selectSample);
            selectSample.scrollIntoView({ block: "nearest" });
        }
    } else {
        showHideControlTree();
        list.selectItem(ej.base.select('[sample-name="grid-overview"]'));
    }
    selectDocumentLibraryControl();
    updateAllControlsButton();
}

function toggleButtonState(id, state) {
    var ele = document.getElementById(id);
    var mobileEle = document.getElementById('mobile-' + id);
    // Phase 5: desktop sample-navigation buttons were removed. Skip desktop toggle if absent.
    if (ele) {
        ele.disabled = state;
        if (state) {
            ele.classList.add('e-disabled');
        } else {
            ele.classList.remove('e-disabled');
        }
    }
    if (mobileEle) {
        mobileEle.disabled = state;
        if (state) {
            mobileEle.classList.add('e-disabled');
        } else {
            mobileEle.classList.remove('e-disabled');
        }
    }
}

function setPropertySectionHeight() {
    if (!isTablet && !isMobile) {
        var propertypane = ej.base.select('.property-section');
        var ele = document.querySelector('.control-section');
        if (ele && propertypane) {
            ele.classList.add('sb-property-border');
        } else {
            ele.classList.remove('sb-property-border');
        }
    }
}

function routeDefault() {
    crossroads.addRoute('', function () {
        var defaultRoute = isDocumentLibraryWorkspace()
            ? (defaultSamples['pdf'] || 'pdf/default.html')
            : 'pdf/default.html';
        window.location.href = '#/' + selectedTheme + '/' + defaultRoute;
        isInitRedirected = true;
    });
    crossroads.bypassed.add(function (request) {
        var hash = request.split('.html')[0].split('/');
        if (samplePath.indexOf(hash.slice(1).join('/')) === -1) {
            var fallbackRoute = isDocumentLibraryWorkspace()
                ? (defaultSamples['pdf'] || defaultSamples[hash[1]] || 'pdf/default.html')
                : (defaultSamples[hash[1]] || 'pdf/default.html');
            location.hash = '#/' + hash[0] + '/' + fallbackRoute;
            isInitRedirected = true;
            reloadPageForRedirection = true;
        }
    });
}

function destroyControls() {
    var elementlist = ej.base.selectAll('.e-control', document.getElementById('control-content'));
    for (var i = 0; i < elementlist.length; i++) {
        var control = elementlist[i];
        if (control.ej2_instances) {
            for (var a = 0; a < control.ej2_instances.length; a++) {
                var instance = control.ej2_instances[a];
                if (instance.element && document.contains(instance.element)){
                    instance.destroy();
                }
            }
        }

    }
}

function loadScriptfile(path) {
    var scriptEle = document.querySelector('script[src="' + path + '"]');
    var doFun;
    var p2 = new Promise(function (resolve, reject) {
        doFun = resolve;
    });
    if (!scriptEle) {
        scriptEle = document.createElement('script');
        scriptEle.setAttribute('type', 'text/javascript');
        scriptEle.setAttribute('src', path);
        scriptEle.onload = doFun;
        if (typeof scriptEle !== 'undefined') {
            document.getElementsByTagName('head')[0].appendChild(scriptEle);
        }
    } else {
        doFun();
    }
    return p2;
}

function getExecFunction(sample) {
    if (execFunction.hasOwnProperty(sample)) {
        return execFunction[sample];
    } else {
        execFunction[sample] = window.default;
        return execFunction[sample];
    }
}

function errorHandler(error) {
    document.getElementById('control-content').innerHTML = error ? error : 'Not Available';
    ej.base.select('#control-content').classList.add('error-content');
    removeOverlay();
}

function plunker(results) {
    var plnkr = JSON.parse(results);
    var prevForm = ej.base.select('#stack-form');
    if (prevForm) {
        ej.base.detach(prevForm);
    }
    var form = ej.base.createElement('form');
    var res = 'https://stackblitz.com/run';
    form.setAttribute('action', res);
    form.setAttribute('method', 'post');
    form.setAttribute('target', '_blank');
    form.id = 'stack-form';
    form.style.display = 'none';
    document.body.appendChild(form);
    var plunks = Object.keys(plnkr);
    for (var x = 0; x < plunks.length; x++) {
        createStackInput('project[files][' + plunks[x] + ']', plnkr[plunks[x]], form);
    }
    createStackInput('project[template]', 'javascript', form);
    createStackInput('project[description]', 'Essential JS 2 Sample', form);
    createStackInput('project[settings]', '{"compile":{"clearConsole":true}}', form);
}
function createStackInput(name, value, form) {
    var input = ej.base.createElement('input');
    input.setAttribute('type', 'hidden');
    input.setAttribute('name', name);
    input.setAttribute('value', value.replace(/{{theme}}/g, selectedTheme).replace(/{{ripple}}/,
        (selectedTheme.indexOf('material') !== -1 ) ? 'ej.base.enableRipple(true);\n' : ''));
    form.appendChild(input);
}

function addRoutes(samplesList) {
    var loop1 = function (node) {
        defaultSamples[node.directory] = node.directory + '/' + node.samples[0].url + '.html';
        var dataManager = new ej.data.DataManager(node.samples);
        var samples = dataManager.executeLocal(new ej.data.Query().sortBy('order', 'ascending'));
        var loop2 = function (subNode) {
            var control = node.directory;
            var sample = subNode.url;
            samplePath = samplePath.concat(control + '/' + sample);
            var sampleName = node.name + ' / ' + ((node.name !== subNode.category) ?
                (subNode.category + ' / ') : '') + subNode.name;
            var selectedTheme = getCleanHash().split('/')[1] ? getCleanHash().split('/')[1] : getThemeDefault();
            var urlString = '/' + selectedTheme + '/' + control + '/' + sample + '.html';
            samplesAr.push('#' + urlString);
            crossroads.addRoute(urlString, function () {
                var dataSourceLoad = document.getElementById(node.dataSourcePath);
                if (node.dataSourcePath && !dataSourceLoad) {
                    var dataAjax = new ej.base.Ajax(node.dataSourcePath, 'GET', true);
                    dataAjax.send().then(function (result) {
                        var ele = ej.base.createElement('script', { id: node.dataSourcePath, innerHTML: result });
                        document.getElementsByTagName('head')[0].appendChild(ele);
                        onDataSourceLoad(node, subNode, control, sample, sampleName);
                    });
                } else {
                    onDataSourceLoad(node, subNode, control, sample, sampleName);
                }


            });
        };
        for (var i = 0; i < samples.length; i++) {
            var subNode = samples[i];
            loop2(subNode);
        }
    };
    for (var i = 0; i < samplesList.length; i++) {
        var node = samplesList[i];
        loop1(node);
    }
    if (ej.base.Browser.isDevice) {
        if (location.hash && samplesAr.indexOf('#/' + getCleanHash()) == -1) {
            var toastObj = new ej.notifications.Toast({
                position: {
                    X: 'Right'
                }
            });
            toastObj.appendTo('#sb-home');
            setTimeout(function () {
                toastObj.show({
                    content: getCleanHash().split('/')[2] + 'component not supported in mobile device'
                });
            }, 200);
        }
    }
}

function onDataSourceLoad(node, subNode, control, sample, sampleName) {
    var controlID = node.uid;
    var sampleID = subNode.uid;
    document.getElementById('open-plnkr').disabled = true;
    var openNew = ej.base.select('#openNew');
    if (openNew) {
        var baseHref = location.href.split('#')[0].split('?')[0];
        const suffix = 'index.html';
        if (baseHref && baseHref.endsWith(suffix)) {  // Check if it ends with 'index.html' and remove it
            baseHref = baseHref.substring(0, baseHref.length - suffix.length);
        }
        openNew.href = baseHref + node.directory + '/' + subNode.url + '/';
    }
    setSbLink();
    const desktopSettings = ej.base.select('.sb-desktop-setting');
    if (!ej.base.Browser.isDevice && desktopSettings) {
        const isAISample = aiRegex.test(control) || aiRegex.test(sample);
        desktopSettings.style.display = isAISample ? 'none' : '';
        desktopSettings.classList.toggle('sb-hide', isAISample);
    }
    var ajaxFile = [];
    var nameFile = [];
    var tabObj = [];
    var jsFile = new ej.base.Ajax('src/' + control + '/' + sample + '.js', 'GET', false);
    var jsname = sample + '.js';

    var htmlFile = new ej.base.Ajax('src/' + control + '/' + sample + '.html', 'GET', false);
    var htmlFileNme = sample + '.html';

    ajaxFile = [jsFile, htmlFile];
    nameFile = [jsname, htmlFileNme];
    if (subNode.sourceFiles) {
        ajaxFile.splice(0);
        nameFile.splice(0);
        var sourcefiles = subNode.sourceFiles;
        for (var i = 0; i < sourcefiles.length; i++) {
            ajaxFile.push(new ej.base.Ajax(sourcefiles[i].path, 'GET', false));
            nameFile.push(sourcefiles[i].displayName);

        }
    }
    var subfile = 0;
    var content;
    for (var file = 0; file < ajaxFile.length; file++) {

        ajaxFile[file].send().then(function (value) {  // jshint ignore:line
            var fileName = nameFile[subfile];
            if (fileName && fileName.indexOf('.html') > 0) {
                content = getStringWithOutDescription(value.toString(), /(\'|\")description/g);
                content = getStringWithOutDescription(content.toString(), /(\'|\")action-description/g);
            }
            content = fileName.indexOf('.html') > 0 ? content.replace(/@section (ActionDescription|Description){[^}]*}/g, '').replace(/&/g, '&amp;')
                .replace(/"/g, '&quot;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;') : value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

            tabObj.push({
                header: { text: nameFile[subfile] },
                data: content,
                content: nameFile[subfile]
            });
            subfile++;
        });

    }
    sourceTabItems = tabObj;
    var ajaxHTML = new ej.base.Ajax('src/' + control + '/' + sample + '.html', 'GET', true);
    var p1 = ajaxHTML.send();
    var jsScriptName = sample;
    if ((aiControlRegex).test(control) && aiControlRegex.test(sample)) {
        jsScriptName = sample.split('ai-')[1];
    }
    var p2 = loadScriptfile('src/' + control + '/' + jsScriptName + '.js');
    var ajaxJs = new ej.base.Ajax('src/' + control + '/' + jsScriptName + '.js', 'GET', true);
    contentTab.selectedItem = 0;
    // for (var k = 0; k < 2; k++) {
    //     var header = getSourceTabHeader(k);
    //     if (header) {
    //         header.innerHTML = sample + (k ? '.html' : '.js');
    //     }
    // }
    var title = document.querySelector('title');
    if (control === 'pdf') {
        title.innerHTML = 'JavaScript PDF Library – Online Demos & ' + subNode.name + ' | Syncfusion';
    }
    else if (control === 'word') {
        title.innerHTML = 'JavaScript Word Library – Online Demos & ' + subNode.name + ' | Syncfusion';
    }
    else if (control === 'powerpoint') {
        title.innerHTML = 'JavaScript PowerPoint Library – Online Demos & ' + subNode.name + ' | Syncfusion';
    }
	else {
        title.innerHTML = node.name + ' · ' + subNode.name + ' · Syncfusion JavaScript (ES5) UI Controls ';
    }
    // ajaxJs.send().then(function (value) {
    //     document.querySelector('.js-source-content').innerHTML = value.toString().replace(/</g, '&lt;').replace(/\>/g, '&gt;');
    //     hljs.highlightBlock(document.querySelector('.js-source-content'));
    // });
    if (!((aiControlRegex).test(control) || ((control === 'spreadsheet' || control === 'document-editor') && (aiControlRegex).test(sample))) || (/^ai-assistview/).test(control)) {
        var plunk = new ej.base.Ajax('src/' + control + '/' + sample + '-stack.json', 'GET', true);
        var p3 = plunk.send();

        p3.then(function (result) {
            document.getElementById('open-plnkr').disabled = false;
            plunker(result);
        });
    }
    Promise.all([
        p1,
        p2
    ]).then(function (results) {
        var htmlString = results[0].toString();
        destroyControls();
        currentControlID = controlID;
        currentSampleID = sampleID;
        currentControl = node.directory;
        addSampleList(samplesList);
        var curIndex = samplesAr.indexOf('#/' + getCleanHash());
        var samLength = samplesAr.length - 1;
        if (curIndex === samLength) {
            toggleButtonState('next-sample', true);
        } else {
            toggleButtonState('next-sample', false);
        }
        if (curIndex === 0) {
            toggleButtonState('prev-sample', true);
        } else {
            toggleButtonState('prev-sample', false);
        }
        ej.base.select('#control-content').classList.remove('error-content');
        document.getElementById('control-content').innerHTML = htmlString;
        var controlEle = document.querySelector('.control-section');
        var controlString = controlEle.innerHTML;
        controlEle.innerHTML = '';
        controlEle.appendChild(ej.base.createElement('div', { className: 'control-wrapper', innerHTML: controlString }));
        renderPropertyPane('#property');
        renderDescription();
        renderActionDescription();
        var htmlCode = ej.base.createElement('div', { innerHTML: htmlString });
        var description = htmlCode.querySelector('#description');
        if (description) {
            ej.base.detach(description);
        }
        var actionDesc = htmlCode.querySelector('#action-description');
        if (actionDesc) {
            ej.base.detach(actionDesc);
        }
        // var htmlCodeSnippet = htmlCode.innerHTML.replace(/&/g, '&amp;')
        //     .replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
        // document.querySelector('.html-source-content').innerHTML = htmlCodeSnippet;
        // hljs.highlightBlock(document.querySelector('.html-source-content'));
        getExecFunction(control + sample)();
        window.navigateSample();
        isExternalNavigation = defaultTree = false;
        setPropertySectionHeight();
        removeOverlay();
        var mobilePropPane = ej.base.select('.sb-mobile-prop-pane .property-section');
        if (mobilePropPane) {
            ej.base.detach(mobilePropPane);
        }
        var propPanel = ej.base.select('#control-content .property-section');
        if (isMobile) {
            if (propPanel) {
                ej.base.select('.sb-mobile-setting').classList.remove('sb-hide');
                ej.base.select('.sb-mobile-prop-pane').appendChild(propPanel);
            } else {
                ej.base.select('.sb-mobile-setting').classList.add('sb-hide');
            }
        }
    }).catch(function (reason) {
        errorHandler(reason.message);
    });
}

function removeOverlay() {
    document.body.setAttribute('aria-busy', 'false');
    sbContentOverlay.classList.add('sb-hide');
    sbRightPane.classList.remove('sb-right-pane-overlay');
    sbHeader.classList.remove('sb-right-pane-overlay');
    mobNavOverlay(false);
    if (!sbBodyOverlay.classList.contains('sb-hide')) {
        sbBodyOverlay.classList.add('sb-hide');
    }
    if (!isMobile) {
        sbRightPane.scrollTop = 0;
    } else {
        sbRightPane.scrollTop = 74;
    }
    if (cultureDropDown.value == "ar") {
        changeRtl(true);
    }

}

function sampleOverlay() {
    document.body.setAttribute('aria-busy', 'true');
    sbHeader.classList.add('sb-right-pane-overlay');
    sbRightPane.classList.add('sb-right-pane-overlay');
    mobNavOverlay(true);
    sbContentOverlay.classList.remove('sb-hide');
}

function overlay() {
    sbHeader.classList.add('sb-right-pane-overlay');
    sbBodyOverlay.classList.remove('sb-hide');
}

function mobNavOverlay(isOverlay) {
    if (ej.base.isDevice) {
        var mobileFoorter = ej.base.select('.sb-mobilefooter');
        if (isOverlay) {
            mobileFoorter.classList.add('sb-right-pane-overlay');
        } else {
            mobileFoorter.classList.remove('sb-right-pane-overlay');
        }
    }
}

function checkSampleLength(directory) {
    var data = new ej.data.DataManager(samplesList);
    var controls = data.executeLocal(new ej.data.Query().where('directory', 'equal', directory));
    return controls[0].samples.length > 1;
}
function setThemeDefault(theme) {
  localStorage.setItem('previousTheme', theme);
}
function getThemeDefault() {
  var previousTheme = localStorage.getItem('previousTheme') || 'tailwind3';
  return previousTheme;
}

function isDocumentLibraryWorkspace() {
    return (location.pathname || '').indexOf('EJ2_Document_Library') !== -1;
}

function parseHash(newHash, oldHash) {
  // Normalize: strip leading `#/` and any `?…` query so `parts` is always
  // `[theme, control, sample, …]`. Without this, URLs like
  // `#/bootstrap5/pdfviewer/collaborative-editing.html?id=room-xyz`
  // would put `bootstrap5?id=room-xyz` into `parts[0]`.
  const cleanHash = ('#/' + newHash).split('?')[0].replace(/^#\//, '');
  const parts = cleanHash.split('/');
  const rawTheme = parts[0] || 'tailwind3';
  const control = parts[1] || '';
  const sampleName = parts[2] || '';

  // Normalize theme for hash (alias form)
  const resolveAlias = (theme) => {
    return theme === 'bootstrap5.3' ? 'bootstrap5' :
           theme === 'bootstrap5.3-dark' ? 'bootstrap5-dark' : theme;
  };

  const displayNewTheme = resolveAlias(rawTheme);
  const displayOldTheme = resolveAlias(selectedTheme || 'tailwind3');
  const baseNewTheme = displayNewTheme.replace('-dark', '');
  const baseOldTheme = displayOldTheme.replace('-dark', '');

  const componentsToAddRoutes = [
    "Chart", "3D Chart", "3D Circular Chart", "Stock Chart", "Arc Gauge",
    "Circular Gauge", "Diagram", "HeatMap Chart", "Linear Gauge", "Maps",
    "Range Selector", "Smith Chart", "Barcode", "Sparkline Charts",
    "TreeMap", "Bullet Chart"
  ];

  // Reload only if base theme has changed
  if (baseNewTheme !== baseOldTheme && themeCollection.includes(displayNewTheme)) {
    setThemeDefault(displayNewTheme);
    location.reload();
    return;
  }

  // Theme variant switched without base change
  if (
    baseNewTheme === baseOldTheme &&
    displayNewTheme !== displayOldTheme &&
    themeCollection.includes(displayNewTheme)
  ) {
    changeBodyClass(displayNewTheme);

    const isComplexComponent = componentsToAddRoutes.some(function (item) {
      return item.toLowerCase() === control.toLowerCase();
    });

    if (isComplexComponent) {
      addRoutes(samplesList);
    } else {
      addSampleList(samplesList);
      return;
    }
  } else {
    addRoutes(samplesList);
  }

  // Re-route for complex controls
  if (
    componentsToAddRoutes.some(function (item) {
      return item.toLowerCase() === control.toLowerCase();
    })
  ) {
    addRoutes(samplesList);
  }

  // Initialize global routing config
  window.samplesJSON = window.samplesJSON || {};
  samplesJSON.skipCommonChunk = window.sampleSkip || [];
    /* if (newHash.length && !ej.base.select('#' + control + '-common') && checkSampleLength(control)) {
         var scriptElement = document.createElement('script');
         scriptElement.src = 'src/' + control + '/common.js';
         scriptElement.id = control + '-common';
         scriptElement.type = 'text/javascript';
         scriptElement.onload = function () {
             crossroads.parse(newHash);
         };
         document.getElementsByTagName('head')[0].appendChild(scriptElement);
     }*/

    // Strip any query string from the hash before parsing, so that routes
    // registered as `/theme/component/sample.html` still match URLs that
    // carry a `?id=…` query (e.g. collaborative-editing session links).
    // The query is preserved on `window.location.hash` and is therefore
    // visible to the per-sample scripts.
    var hashForRouting = cleanHash;
    crossroads.parse(hashForRouting);
}

// function getSourceTabHeader(index) {
//     return document.querySelectorAll('.sb-source-code-section>.e-tab-header .e-tab-text')[index];
// }

function processDeviceDependables() {
    const desktopSettings = ej.base.select('.sb-desktop-setting');
    if (!desktopSettings) {
        return;
    }

    const hashParts = (window.location.hash || '').split('/');
    const controlName = hashParts[2] || '';
    const sampleName = (hashParts[3] || '').replace('.html', '');
    const isAISample = aiRegex.test(controlName) || aiRegex.test(sampleName);

    if (ej.base.Browser.isDevice || isAISample) {
        desktopSettings.classList.add('sb-hide');
        desktopSettings.style.display = 'none';
    } else {
        desktopSettings.classList.remove('sb-hide');
        desktopSettings.style.display = '';
    }
}

function renderPropertyPane(ele) {
    var contentEle = ej.base.select('#control-content');
    var elem = contentEle.querySelector(ele);
    var title;
    if (!elem) {
        return;
    }
    title = elem.getAttribute('title');
    var parentEle = elem.parentElement;
    elem = ej.base.detach(elem);
    elem.classList.add('property-panel-table');
    var parentPane = ej.base.createElement('div', {
        className: 'property-panel-section',
        innerHTML: "<div class=\"property-panel-header\">" + title + "</div><div class=\"property-panel-content\"></div>"
    });
    parentPane.children[1].appendChild(elem);
    parentEle.appendChild(parentPane);
}

// Phase 3: description and action-description are rendered inside the Documentation tab
// (#sb-docs-tab). The Demo tab is documentation-free.
function getDocsHost() {
    return document.getElementById('sb-docs-tab');
}

function renderDescription() {
    var docsHost = getDocsHost();
    if (!docsHost) return;
    var description = ej.base.select('#description', ej.base.select('#control-content'));
    // Remove any previously rendered description so successive navigations don't duplicate.
    var existing = ej.base.select('#description', docsHost);
    if (existing) {
        ej.base.detach(existing);
    }
    if (description) {
        docsHost.appendChild(description);
    }
}

function renderActionDescription() {
    var actionHost = document.querySelector('.sb-action-description');
    if (!actionHost) return;
    var aDescription = ej.base.select('#action-description', ej.base.select('#control-content'));
    if (aDescription) {
        actionHost.innerHTML = '';
        actionHost.appendChild(aDescription);
        actionHost.style.display = '';
    } else {
        actionHost.style.display = 'none';
    }
    var loadEle = document.getElementById('sb-content');
     if (loadEle.ej2_instances[0])
        loadEle.ej2_instances[0].tbObj.refreshOverflow();
}
function getStringWithOutDescription(code, descRegex) {
    var lines = code.split('\n');
    var desStartLine = null;
    var desEndLine = null;
    var desInsideDivCnt = 0;
    for (var i = 0; i < lines.length; i++) {
        var curLine = lines[i];
        if (desStartLine) {
            if (/<div/g.test(curLine)) {
                desInsideDivCnt = desInsideDivCnt + 1;
            }
            if (desInsideDivCnt && /<\/div>/g.test(curLine)) {
                desInsideDivCnt = desInsideDivCnt - 1;
            } else if (!desEndLine && /<\/div>/g.test(curLine)) {
                desEndLine = i + 1;
            }
        }
        if (descRegex.test(curLine)) {
            desStartLine = i;
        }
    }
    if (desEndLine && desStartLine) {
        lines.splice(desStartLine, desEndLine - desStartLine);
    }
    return lines.join('\n');
}

function loadJSON() {
    var switchText = localStorage.getItem('input-mode') || 'mouse';
    if (ej.base.Browser.isDevice || window.screen.width <= 850) {
        switchText = 'touch';
    }
    setLeftPaneHeight();
    if (isMobile) {
        ej.base.select('#left-sidebar').classList.add('sb-hide');
        ej.base.select('.sb-left-footer-links').appendChild(ej.base.select('.sb-footer-left'));
        leftToggle.classList.remove('toggle-active');
    }
    /**
     * Tab View
     */
    if (isTablet || (ej.base.Browser.isDevice && isPc)) {
        leftToggle.classList.remove('toggle-active');
        ej.base.select('.sb-right-pane').classList.add('control-fullview');
    }

    if (isTablet || ej.base.Browser.isDevice) {
        ej.base.select('.sb-responsive-section').classList.add('sb-active');
    }

    overlay();
    changeMouseOrTouch(switchText);
    localStorage.removeItem('ej2-switch');
     // Fix: Get theme from localStorage and update URL if needed
    var storedTheme = getThemeDefault();
    var currentHash = location.hash;
    
    if (currentHash) {
        var hashParts = currentHash.split('/');
        // Strip any trailing query (`?id=…`) from each part so themes/controls/sample
        // don't accidentally carry it into localStorage comparisons or newHash.
        for (var hi = 0; hi < hashParts.length; hi++) {
            var qIdx = hashParts[hi].indexOf('?');
            if (qIdx > -1) {
                hashParts[hi] = hashParts[hi].substring(0, qIdx);
            }
        }
        var urlTheme = hashParts[1];

        // If URL theme differs from stored theme, update URL
        if (urlTheme !== storedTheme) {
            hashParts[1] = storedTheme;
            var newHash = hashParts.join('/');
            // Update URL without triggering hash change event yet
            history.replaceState(null, null, newHash);
            selectedTheme = storedTheme;
        }
    } else {
        // No hash present, set default with stored theme
        var defaultHash = '#/' + storedTheme + '/pdf/default.html';
        history.replaceState(null, null, defaultHash);
        selectedTheme = storedTheme;
    }
    ej.base.enableRipple(selectedTheme.indexOf('material') !== -1 || !selectedTheme);
    loadTheme(selectedTheme);
}
loadJSON();

// Canonical URLs Management
let canonicalUrlsMap = {};
let canonicalDataLoaded;
var componentMapping = {
    "spreadsheet" : "spreadsheet-editor",
    "document-editor" : "docx-editor",
    "pdfviewer" : "pdf-viewer",
    "pptx-editor" : "pptx-editor",
    "pdf" : "pdf",
    "excel" : "excel",
    "powerpoint" : "powerpoint",
    "word" : "word"
}; 

// Load canonical URLs on app init
canonicalDataLoaded = fetch('./canonical-urls.json')
  .then(response => response.json())
  .then(data => {
    canonicalUrlsMap = data;
  })
  .catch(error => console.error('Error loading canonical-urls.json:', error));

// Function to update canonical tag based on current hash
function updateCanonicalTag() {
  const hash = window.location.hash;
  const hashParts = hash.replace('#/', '').split('/');
  // Strip any `?id=…` query that may be appended to the sample name.
  for (var qi = 0; qi < hashParts.length; qi++) {
    var qIdx = hashParts[qi].indexOf('?');
    if (qIdx > -1) {
      hashParts[qi] = hashParts[qi].substring(0, qIdx);
    }
  }

  if (hashParts.length >= 3) {
    const controlKey = hashParts[1]; // e.g. 'grid', 'treegrid'
    const displaySampleName = (hashParts[2] || 'default').replace(/\.html$/i, ''); // e.g. 'default', 'overview', 'editing'

    if (aiRegex.test(displaySampleName)) {
      var existingAiCanonical = document.querySelector('link[rel="canonical"]');
      if (existingAiCanonical) {
        existingAiCanonical.parentNode.removeChild(existingAiCanonical);
      }
      return;
    }

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }

    // Build canonical URL: mapped for default/overview, self-referenced for other samples
    var canonicalUrl = '';
    if ((displaySampleName === 'default' || displaySampleName === 'overview' || (displaySampleName && displaySampleName.indexOf('-overview') !== -1) || (displaySampleName && displaySampleName.indexOf('default-') === 0)) && canonicalUrlsMap[controlKey]) {
      // Use mapped canonical URL for default/overview samples
      canonicalUrl = canonicalUrlsMap[controlKey];
    }
    else {
      var desiredPart = controlKey + '/' + displaySampleName + '/';
      canonicalUrl = 'https://document.syncfusion.com/demos/' + componentMapping[controlKey] +'/javascript-es5/'+ controlKey +'/'+ displaySampleName  +'/';
    }
    if (controlKey === 'pdf') {
        try {
            var softwareApplication = {
                "@context": "https://schema.org",
                "@type": "SoftwareApplication",
                "name": "JavaScript PDF Library",
                "applicationCategory": "WebApplication",
                "operatingSystem": "Any",
                "description": "Syncfusion’s JavaScript PDF Library is a powerful, high-performance, non-UI class library. It provides seamless integration of advanced PDF functionalities into applications developed with TypeScript, JavaScript, Angular, React, Vue, ASP.NET Core, and ASP.NET MVC.",
                "url": canonicalUrl,
                "publisher": {
                    "@type": "Organization",
                    "name": "Syncfusion",
                    "url": "https://www.syncfusion.com"
                }
            };

            var breadcrumbList = {
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                "itemListElement": [
                    {
                        "@type": "ListItem",
                        "position": 1,
                        "name": "Document Solutions",
                        "item": "https://document.syncfusion.com/"
                    },
                    {
                        "@type": "ListItem",
                        "position": 2,
                        "name": "PDF",
                        "item": "https://document.syncfusion.com/demos/pdf/"
                    },
                    {
                        "@type": "ListItem",
                        "position": 3,
                        "name": "JavaScript",
                        "item": canonicalUrl
                    }
                ]
            };

            var webPage = {
                "@context": "https://schema.org",
                "@type": "WebPage",
                "name": "JavaScript PDF Library– Demo",
                "url": canonicalUrl,
                "description": " With Syncfusion’s JavaScript PDF Library, you can easily read, create, and manipulate PDF documents programmatically without the need of Adobe Acrobat.",
                "isPartOf": {
                    "@type": "WebSite",
                    "name": "Syncfusion Document Solutions",
                    "url": "https://document.syncfusion.com/"
                }
            };

            function appendJsonLd(obj, key) {
                key = key || 'pdf';
                var selector = 'script[type="application/ld+json"][data-jsonld="' + key + '"]';
                var existing = document.querySelectorAll(selector);
                existing.forEach(function (el) { el.parentNode.removeChild(el); });
                var s = document.createElement('script');
                s.type = 'application/ld+json';
                s.setAttribute('data-jsonld', key);
                s.text = JSON.stringify(obj);
                document.head.appendChild(s);
            }

            appendJsonLd(softwareApplication, 'pdf-software');
            appendJsonLd(breadcrumbList, 'pdf-breadcrumb');
            appendJsonLd(webPage, 'pdf-webpage');
        } catch (e) {
            console && console.warn && console.warn('injectJsonLdForPdf error', e);
        }
    }
    canonicalLink.href = canonicalUrl;
  }
}

// Set up hash change listener
window.addEventListener('hashchange', updateCanonicalTag);

// Handle initial load - wait for canonical data to load first
document.addEventListener('DOMContentLoaded', function() {
  if (window.location.hash) {
    // Wait for the canonical data to load before updating
    canonicalDataLoaded.then(() => {
      updateCanonicalTag();
    });
  }
});
