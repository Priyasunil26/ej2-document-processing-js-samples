ej.base.enableRipple(window.ripple)
var resourceBase = 'https://document.syncfusion.com/content/word-resources/';
var imageNames = ['Apple_Juice.png', 'Grape_Juice.png', 'Hot_Soup.png'];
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
function createDocument(images) {
    var document = ej.docx.WordDocument.create();
    var section = document.sections[0];
    section.pageSetup.margins.all = 50;
    section.pageSetup.differentFirstPage = true;
    var paragraph = section.body.paragraphs[0];
    var textRange;
    var i, j, c, cell;
    // ---------------- Table Cell Spacing ----------------
    textRange = paragraph.appendTextRange();
    textRange.text = 'Table Cell spacing...';
    textRange.characterFormat.fontSize = 14;
    section.body.appendParagraph();
    var table = section.body.appendTable();
    table.resetCells(25, 5);
    table.tableFormat.borders.borderType = ej.docx.BorderStyle.DotDash;
    table.tableFormat.paddings.all = 5;
    table.tableFormat.cellSpacing = 2;
    for (var r = 0; r < table.rows.length; r++) {
        table.rows[r].rowFormat.isBreakAcrossPages = true;
    }
    table.rows[0].isHeader = true;
    for (i = 0; i < table.rows[0].cells.length; i++) {
        cell = table.rows[0].cells[i];
        paragraph = cell.paragraphs[0] || cell.appendParagraph();
        paragraph.paragraphFormat.afterSpacing = 0;
        paragraph.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
        textRange = paragraph.appendTextRange();
        textRange.text = 'Header ' + (i + 1);
        textRange.characterFormat.fontName = 'Bitstream Vera Serif';
        textRange.characterFormat.fontSize = 10;
        textRange.characterFormat.bold = true;
        textRange.characterFormat.textColor = ej.docx.Color.DarkBlue;
        cell.cellFormat.backColor = 'CBD3E2';
    }
    for (i = 1; i < table.rows.length; i++) {
        for (j = 0; j < 5; j++) {
            cell = table.rows[i].cells[j];
            paragraph = cell.paragraphs[0] || cell.appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
            textRange = paragraph.appendTextRange();
            textRange.text = 'Cell ' + i + ' , ' + (j + 1);
            textRange.characterFormat.textColor = ej.docx.Color.Orange;
            textRange.characterFormat.bold = true;
            cell.cellFormat.backColor = i % 2 === 1 ? 'E7EBF5' : 'F6F9FF';
        }
    }
    table.autoFit(ej.docx.AutoFitType.FitToContent);
    // ---------------- Nested Table ----------------
    section.body.appendParagraph();
    paragraph = section.body.appendParagraph();
    paragraph.paragraphFormat.pageBreakBefore = true;
    textRange = paragraph.appendTextRange();
    textRange.text = 'Nested Table...';
    textRange.characterFormat.fontSize = 14;
    section.body.appendParagraph();
    table = section.body.appendTable();
    table.resetCells(5, 3);
    table.tableFormat.paddings.all = 5;
    table.tableFormat.cellSpacing = 2.5;
    table.tableFormat.borders.borderType = ej.docx.BorderStyle.DotDash;
    for (i = 0; i < table.rows.length; i++) {
        for (j = 0; j < 3; j++) {
            cell = table.rows[i].cells[j];
            paragraph = cell.paragraphs[0] || cell.appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
            textRange = paragraph.appendTextRange();
            if (i === 0) {
                textRange.text = 'Header ' + (j + 1);
                textRange.characterFormat.fontName = 'Bitstream Vera Serif';
                textRange.characterFormat.fontSize = 10;
                textRange.characterFormat.textColor = ej.docx.Color.DarkBlue;
                cell.cellFormat.backColor = 'F29732';
            }
            else {
                textRange.text = i === 2 && j === 2 ? 'Nested Table' : 'Cell ' + i + ' , ' + (j + 1);
                textRange.characterFormat.textColor = ej.docx.Color.Orange;
            }
            textRange.characterFormat.bold = true;
            if (j === 2) {
                cell.width = 200;
            }
        }
    }
    // Adding a nested table.
    var nestTable = table.rows[2].cells[2].appendTable();
    nestTable.resetCells(3, 3);
    nestTable.tableFormat.borders.borderType = ej.docx.BorderStyle.DotDash;
    nestTable.tableFormat.horizontalAlignment = ej.docx.TableAlignment.Center;
    for (i = 0; i < nestTable.rows.length; i++) {
        for (j = 0; j < 3; j++) {
            cell = nestTable.rows[i].cells[j];
            paragraph = cell.paragraphs[0] || cell.appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
            cell.cellFormat.backColor = 'E7EBF5';
            textRange = paragraph.appendTextRange();
            textRange.text = 'Cell ' + i + ' , ' + (j + 1);
            textRange.characterFormat.textColor = ej.docx.Color.Black;
            textRange.characterFormat.bold = true;
        }
    }
    nestTable.autoFit(ej.docx.AutoFitType.FitToContent);
    table.autoFit(ej.docx.AutoFitType.FitToWindow);
    // ---------------- Table with Images ----------------
    section = document.addSection();
    paragraph = section.body.appendParagraph();
    textRange = paragraph.appendTextRange();
    textRange.text = 'Table with Images';
    textRange.characterFormat.fontSize = 13;
    textRange.characterFormat.textColor = ej.docx.Color.DarkBlue;
    textRange.characterFormat.bold = true;
    section.body.appendParagraph();
    table = section.body.appendTable();
    table.resetCells(1, 3);
    var headings = ['SNO', 'Drinks', 'Showcase Image'];
    table.rows[0].height = 25;
    for (i = 0; i < 3; i++) {
        cell = table.rows[0].cells[i];
        paragraph = cell.paragraphs[0] || cell.appendParagraph();
        paragraph.paragraphFormat.afterSpacing = 0;
        paragraph.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
        textRange = paragraph.appendTextRange();
        textRange.text = headings[i];
        textRange.characterFormat.bold = true;
        textRange.characterFormat.fontName = 'Cambria';
        textRange.characterFormat.fontSize = 11;
        textRange.characterFormat.textColor = ej.docx.Color.White;
        if (i === 0) {
            cell.width = 50;
        }
        if (i === 2) {
            cell.width = 200;
        }
        cell.cellFormat.verticalAlignment = ej.docx.TableCellVerticalAlignment.Center;
        cell.cellFormat.backColor = '9DA1BE';
        cell.cellFormat.borders.borderType = ej.docx.BorderStyle.Single;
    }
    var names = ['Apple Juice', 'Grape Juice', 'Hot Soup'];
    for (var k = 0; k < names.length; k++) {
        var row = table.appendRow();
        var values = [String(k + 1), names[k]];
        for (c = 0; c < 2; c++) {
            paragraph = row.cells[c].paragraphs[0] || row.cells[c].appendParagraph();
            paragraph.paragraphFormat.afterSpacing = 0;
            paragraph.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
            textRange = paragraph.appendTextRange();
            textRange.text = values[c];
            textRange.characterFormat.bold = true;
            textRange.characterFormat.fontSize = 10;
            if (c === 1) {
                textRange.characterFormat.textColor = ej.docx.Color.DarkSlateBlue;
            }
        }
        paragraph = row.cells[2].paragraphs[0] || row.cells[2].appendParagraph();
        paragraph.paragraphFormat.afterSpacing = 0;
        paragraph.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
        paragraph.appendImage(images[k]);
        for (c = 0; c < 3; c++) {
            row.cells[c].cellFormat.verticalAlignment = ej.docx.TableCellVerticalAlignment.Center;
            row.cells[c].cellFormat.borders.borderType = ej.docx.BorderStyle.Single;
            row.cells[c].cellFormat.backColor = 'D9DFEF';
        }
    }
    table.autoFit(ej.docx.AutoFitType.FixedColumnWidth);
    return document;
}

    var button = new ej.buttons.Button();
    button.appendTo('#wordFormatTableBtn');
    button.element.onclick = function () {
        Promise.all(imageNames.map(function (n) { return fetchBytes(resourceBase + encodeURIComponent(n)); }))
            .then(function (images) {
            var doc = createDocument(images);
            doc.save('FormatTable.docx');
        }).catch(function (err) {
            console.error('Generate DOCX failed:', err);
        });
    };

