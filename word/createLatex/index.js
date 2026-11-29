ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    button.appendTo('#wordCreateLatexBtn');
    button.element.onclick = function () {
        try {
            generate(document.getElementById('wordCreateLatexLatex').value);
        } catch (err) {
            console.error('Generate DOCX failed:', err);
        }
    };
    function generate(latex) {
        var doc = ej.docx.WordDocument.create();
        var section = doc.sections[0];
        section.pageSetup.margins.top = 72;
        section.pageSetup.margins.bottom = 72;
        section.pageSetup.margins.left = 72;
        section.pageSetup.margins.right = 72;
        var paragraph = section.body.appendParagraph();
        var textRange = paragraph.appendText('Mathematical equation');
        textRange.characterFormat.fontSize = 28;
        paragraph.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
        paragraph.paragraphFormat.afterSpacing = 12;
        paragraph = section.body.appendParagraph();
        if (latex) {
            paragraph.appendMath(latex);
        }
        doc.save('CreateEquationLaTeX.docx');
    }

