ej.base.enableRipple(window.ripple)
var resourceBase = 'https://document.syncfusion.com/content/word-resources/';
function fetchBytes(url) {
    return fetch(url, { cache: 'no-cache' })
        .then(function (res) {
        if (!res.ok) {
            throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText);
        }
        return res.arrayBuffer();
    })
        .then(function (buf) { return new Uint8Array(buf); });
}
function insertHeaderFooter(document, section, header, footer, headerText, borderType, logoBytes, includeNumPages) {
    if (includeNumPages === void 0) { includeNumPages = false; }
    var headerPar;
    var table = header.appendTable();
    table.tableFormat.borders.borderType = borderType;
    table.resetCells(1, 2);
    for (var _i = 0, _a = table.rows; _i < _a.length; _i++) {
        var row = _a[_i];
        for (var _b = 0, _c = row.cells; _b < _c.length; _b++) {
            var cell = _c[_b];
            cell.width = 265;
        }
    }
    // Logo
    headerPar = table.rows[0].cells[0].appendParagraph();
    headerPar.paragraphFormat.afterSpacing = 0;
    var picture = headerPar.appendImage(logoBytes);
    picture.width = 232.5;
    picture.height = 54.75;
    // Address
    headerPar = table.rows[0].cells[1].appendParagraph();
    headerPar.paragraphFormat.afterSpacing = 0;
    var txt = headerPar.appendText('Company Headquarters,\n2501 Aerial Center Parkway,\nSuite 110, Morrisville, NC 27560,\nTEL 1-888-936-8638.');
    txt.characterFormat.fontSize = 12;
    txt.characterFormat.characterSpacing = 1.7;
    headerPar.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Right;
    // Header text
    headerPar = header.appendParagraph();
    headerPar.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
    txt = headerPar.appendText(headerText);
    txt.characterFormat.characterSpacing = 1.7;
    // Footer
    var footerPar = footer.appendParagraph();
    footerPar.paragraphFormat.tabs.addTab(523, ej.docx.TabJustification.Right, ej.docx.TabLeader.NoLeader);
    footerPar.appendText('Copyright Northwind Inc. 2001 - 2017');
    footerPar.appendText('\tPage ');
    footerPar.appendField('Page', ej.docx.FieldType.Page);
    if (includeNumPages) {
        footerPar.appendText(' of ');
        footerPar.appendField('TotalNumberOfPages', ej.docx.FieldType.NumPages);
    }
    section.pageSetup.restartPageNumbering = true;
    section.pageSetup.pageStartingNumber = 1;
    section.pageSetup.pageNumberStyle = ej.docx.PageNumberStyle.Arabic;
}
function insertFirstPageHeaderFooter(document, section, logo) {
    insertHeaderFooter(document, section, section.headersFooters.firstPageHeader, section.headersFooters.firstPageFooter, 'First Page Header', ej.docx.BorderStyle.None, logo);
}
function insertOddPageHeaderFooter(document, section, logo) {
    insertHeaderFooter(document, section, section.headersFooters.oddHeader, section.headersFooters.oddFooter, 'Odd Page Header', ej.docx.BorderStyle.None, logo);
}
function insertEvenPageHeaderFooter(document, section, logo) {
    insertHeaderFooter(document, section, section.headersFooters.evenHeader, section.headersFooters.evenFooter, 'Even Page Header', ej.docx.BorderStyle.Single, logo, true);
}

    var button = new ej.buttons.Button();
    button.appendTo('#wordHeaderFooterBtn');
    var firstPageCheckbox = document.getElementById('differentFirstPage');
    var oddEvenCheckbox = document.getElementById('differentOddEvenPages');
    button.element.onclick = function () {
        var differentFirstPage = firstPageCheckbox.checked;
        var differentOddEvenPages = oddEvenCheckbox.checked;
        Promise.all([
            fetchBytes(resourceBase + 'Northwind_logo.png'),
            fetchBytes(resourceBase + 'WinFAQ.txt')
        ]).then(function (_a) {
            var logo = _a[0], textBytes = _a[1];
            var text = new TextDecoder('utf-16le').decode(textBytes);
            var doc = ej.docx.WordDocument.create();
            var section = doc.lastSection;
            if (differentFirstPage) {
                section.pageSetup.differentFirstPage = true;
                insertFirstPageHeaderFooter(doc, section, logo);
                if (differentOddEvenPages) {
                    section.pageSetup.differentOddAndEvenPages = true;
                    insertOddPageHeaderFooter(doc, section, logo);
                    insertEvenPageHeaderFooter(doc, section, logo);
                }
                else {
                    insertOddPageHeaderFooter(doc, section, logo);
                }
            }
            else if (differentOddEvenPages) {
                section.pageSetup.differentOddAndEvenPages = true;
                insertOddPageHeaderFooter(doc, section, logo);
                insertEvenPageHeaderFooter(doc, section, logo);
            }
            else {
                insertOddPageHeaderFooter(doc, section, logo);
            }
            var paragraph = section.body.paragraphs[0];
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.appendText(text);
            doc.save('HeaderAndFooter.docx');
        }).catch(function (err) {
            console.error('Generate DOCX failed:', err);
        });
    };

