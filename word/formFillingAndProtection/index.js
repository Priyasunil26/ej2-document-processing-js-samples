ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    var viewBtn = new ej.buttons.Button();
    viewBtn.appendTo('#wordViewTemplateFormFillingBtn');
    viewBtn.element.onclick = function () {
        downloadTemplate('https://document.syncfusion.com/content/word-resources/ContentControlTemplate.docx', 'ContentControlTemplate.docx');
    };
    button.appendTo('#wordFormFillingBtn');
    button.element.onclick = function () {
        generate().catch(function (err) {
            console.error('Generate DOCX failed:', err);
        });
    };

    // Collections may be exposed as arrays or as list objects with toArray().
    function toList(c) { return Array.isArray(c) ? c : c.toArray(); }

    function generate() {
        return fetch('https://document.syncfusion.com/content/word-resources/ContentControlTemplate.docx', { cache: 'no-cache' }).then(function (res) {
            if (!res.ok) {
                throw new Error('Failed to fetch input document: ' + res.status + ' ' + res.statusText);
            }
            return res.arrayBuffer();
        }).then(function (buffer) {
            var document = ej.docx.WordDocument.load(new Uint8Array(buffer));
        var body = toList(document.sections[0].body.items);
        var day = 86400000, today = new Date();
        var formatted = [];

        // cell paragraph of table: table.rows[r].cells[c].items[0]
        var cellPara = function (t, r, c) {
            return toList((toList(t.rows[r].cells[c].items)[0]).items);
        };

        var table0 = body[0];   // Overall Status
        var para1 = toList((body[1]).items); // Date
        var table2 = body[2];   // Project details
        var table3 = body[3];   // Vision / Issues / Milestones
        var contact = body[5];

        var setText = function (cc, text) {
            var tr = toList(cc.paragraphItems)[0];
            tr.text = text;
            cc.contentControlProperties.lockContents = true;
            formatted.push(tr);
        };
        var setLines = function (cc, lines) {
            cc.paragraphItems.clear();
            cc.contentControlProperties.multiline = true;
            for (var i = 0; i < lines.length; i++) {
                if (i > 0) { cc.paragraphItems.add(new ej.docx.Break(ej.docx.BreakType.LineBreak)); }
                var tr = new ej.docx.TextRange(document);
                cc.paragraphItems.add(tr);
                tr.text = lines[i];
                formatted.push(tr);
            }
            cc.contentControlProperties.lockContents = true;
        };
        var addItems = function (cc, names) {
            for (var i = 0; i < names.length; i++) {
                var li = new ej.docx.ContentControlListItem();
                li.displayText = names[i];
                li.value = String(i + 2);
                cc.contentControlProperties.contentControlListItems.add(li);
            }
        };

        // Status: table0 row0 cell1, items [cc, text, cc(Status), text]
        var status = cellPara(table0, 0, 1)[2];
        setText(status, 'In-Progress');
        addItems(status, ['Testing', 'Review', 'Completed']);

        // ReportDate: last item of paragraph 1
        setText(para1[para1.length - 1], today.toLocaleDateString());

        // Project details table
        setText(cellPara(table2, 0, 1)[0], 'Website for Adventure works cycle'); // ProjectName
        setText(cellPara(table2, 0, 3)[0], 'Nancy Davolio');                     // ProjectManager
        setText(cellPara(table2, 1, 1)[0], '10');                                // TeamSize
        setText(cellPara(table2, 1, 3)[0], 'Adventure Works Cycle');             // TeamName
        var csharp = cellPara(table2, 2, 1)[0];        // C# checkbox
        csharp.contentControlProperties.lockContents = true;
        csharp.contentControlProperties.isChecked = true;
        var platform = cellPara(table2, 2, 3)[0];      // Platform
        setText(platform, 'ASP.NET');
        addItems(platform, ['ASP.NET MVC', 'ASP.NET Core', 'Blazor']);
        setText(cellPara(table2, 3, 1)[0], new Date(today.getTime() - 6 * day).toLocaleDateString()); // StartDate
        setText(cellPara(table2, 3, 3)[1], new Date(today.getTime() - 1 * day).toLocaleDateString()); // EndDate

        // Vision / Issues / Milestones table (cell 1: [space text, cc])
        setText(cellPara(table3, 0, 1)[1], 'Launch a website on ' +
            new Date(today.getTime() + 50 * day).toLocaleDateString() +
            ' that allows customers to purchase products online and reflects Adventure Works Cycle ' +
            'having the highest quality and the best products in its category.');
        setText(cellPara(table3, 1, 1)[1], 'By the end of next month, if we do not have a finalized product image, ' +
            'we will not be able to meet our deployment deadline.');
        setLines(cellPara(table3, 2, 1)[1], ['Framed the basic structure of website.', ' Applied for design review.']);
        setLines(cellPara(table3, 3, 1)[1], ['Prepare design files for development.',
            ' Start development - Sprint 1 (Homepage & Product Detail Page).']);
        setLines(cellPara(table3, 4, 1)[1], [
            new Date(today.getTime() + 15 * day).toLocaleDateString() + ' : Design Approval',
            ' ' + new Date(today.getTime() + 30 * day).toLocaleDateString() + ' : Development Begins',
            ' ' + new Date(today.getTime() + 45 * day).toLocaleDateString() + ' : Deployment']);

        // Block content control
        contact.contentControlProperties.lockContents = true;

        for (var f = 0; f < formatted.length; f++) {
            formatted[f].characterFormat.fontName = 'Century Gothic';
            formatted[f].characterFormat.fontSize = 12;
            formatted[f].characterFormat.textColor = ej.docx.Color.Black;
        }
            document.save('FormFillingAndProtection.docx');
        });
    }


function downloadTemplate(url, fileName) {
    fetch(url, { cache: 'no-cache' })
        .then(function (res) {
            if (!res.ok) { throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText); }
            return res.blob();
        })
        .then(function (blob) {
            var objectUrl = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = objectUrl;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(objectUrl);
        })
        .catch(function (err) { console.error('View Template failed:', err); });
}
