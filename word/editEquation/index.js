ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    var viewBtn = new ej.buttons.Button();
    viewBtn.appendTo('#wordViewTemplateEquationBtn');
    viewBtn.element.onclick = function () {
        downloadTemplate('https://document.syncfusion.com/content/word-resources/MathematicalEquation.docx', 'MathematicalEquation.docx');
    };
    button.appendTo('#wordEditEquationBtn');
    button.element.onclick = function () {
        generate().catch(function (err) {
            console.error('Generate DOCX failed:', err);
        });
    };
    function generate() {
        return fetch('https://document.syncfusion.com/content/word-resources/MathematicalEquation.docx', { cache: 'no-cache' }).then(function (res) {
            if (!res.ok) {
                throw new Error('Failed to fetch input document: ' + res.status + ' ' + res.statusText);
            }
            return res.arrayBuffer();
        }).then(function (buffer) {
        var doc = ej.docx.WordDocument.load(new Uint8Array(buffer));
        var body = doc.lastSection.body;
        var paragraph = body.items[3];
        var math = paragraph.items[0];
        var mathRadical = math.mathParagraph.maths[0].functions[1];
        var mathFraction = mathRadical.equation.functions[0];
        var mathNAry = mathFraction.numerator.functions[0];
        var mathScript = mathNAry.equation.functions[0];
        var mathDelimiter = mathScript.equation.functions[0];
        mathScript = mathDelimiter.equations[0].functions[0];
        var mathParaItem = mathScript.equation.functions[0];
        mathParaItem.item.text = 'x';
        var mathBar = mathDelimiter.equations[0].functions[2];
        mathParaItem = mathBar.equation.functions[0];
        mathParaItem.item.text = 'x';
        paragraph = body.items[6];
        math = paragraph.items[0];
        mathScript = math.mathParagraph.maths[0].functions[0];
        mathParaItem = mathScript.equation.functions[0];
        mathParaItem.item.text = 'x';
        paragraph = body.items[7];
        var math2 = paragraph.items[0];
        mathBar = math2.mathParagraph.maths[0].functions[0];
        mathParaItem = mathBar.equation.functions[0];
        mathParaItem.item.text = 'x';
        doc.save('EditEquation.docx');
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
