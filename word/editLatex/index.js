ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    var viewBtn = new ej.buttons.Button();
    viewBtn.appendTo('#wordViewTemplateLatexBtn');
    viewBtn.element.onclick = function () {
        downloadTemplate('https://document.syncfusion.com/content/word-resources/EditEquationLaTeXInput.docx', 'EditEquationLaTeXInput.docx');
    };
    button.appendTo('#wordEditLatexBtn');
    button.element.onclick = function () {
        generate(document.getElementById('wordEditLatexLatex').value).catch(function (err) {
            console.error('Generate DOCX failed:', err);
        });
    };
    function generate(latex) {
        return fetch('https://document.syncfusion.com/content/word-resources/EditEquationLaTeXInput.docx', { cache: 'no-cache' }).then(function (res) {
            if (!res.ok) {
                throw new Error('Failed to fetch input document: ' + res.status + ' ' + res.statusText);
            }
            return res.arrayBuffer();
        }).then(function (buffer) {
        var doc = ej.docx.WordDocument.load(new Uint8Array(buffer));
        var math = doc.body.paragraphs[2].items[0];
        if (math && latex) {
            math.mathParagraph.latex = latex;
        }
        doc.save('EditEquationLaTeX.docx');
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
