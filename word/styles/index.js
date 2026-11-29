ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    button.appendTo('#createbtn');
    button.element.onclick = function () {
        var doc = ej.docx.WordDocument.create();
        var builtInStyle = document.getElementById('Radio1');
        var section = doc.sections[0];
        if (builtInStyle && builtInStyle.checked) {
            for (var i = 1; i <= 6; i++) {
                var para = section.paragraphs[section.paragraphs.count - 1];
                para.applyStyle('Heading' + i);
                para.appendText('Hello World. This para is written with style ' + para.styleId);
                para = section.body.appendParagraph();
            }

            var browsers = ['Google Chrome', 'Mozilla Firefox', 'Internet Explorer', 'Microsoft Edge'];
            for (var j = 0; j < browsers.length; j++) {
                var listParagraph = section.body.appendParagraph();
                listParagraph.listFormat.applyDefBulletStyle();
                listParagraph.appendText(browsers[j]);
            }
        } else {
            var style = doc.styles.addParagraphStyle('User_defined_style');
            style.paragraphFormat.backColor = ej.docx.Color.LightGray;
            style.paragraphFormat.afterSpacing = 18;
            style.paragraphFormat.beforeSpacing = 18;
            style.paragraphFormat.borders.borderType = ej.docx.BorderStyle.DotDash;
            style.paragraphFormat.borders.lineWidth = 0.5;
            style.paragraphFormat.lineSpacing = 15;
            style.characterFormat.fontName = 'Calibri';
            style.characterFormat.italic = true;

            var paragraph = section.paragraphs[0];
            paragraph.appendText('A new paragraph style is created and is applied to this paragraph.');
            paragraph.applyStyle('User_defined_style');

            var listStyle = doc.addListStyle(ej.docx.ListType.Numbered, 'User_defined_list');
            var level = listStyle.levels.getItem(0);
            level.patternType = ej.docx.ListPatternType.Arabic;
            level.startAt = 1;
            level.numberPrefix = '(';
            level.numberSuffix = ')';

            var customListParagraph = section.body.appendParagraph();
            customListParagraph.appendText('A custom list style is created and is applied to this paragraph.');
            customListParagraph.listFormat.applyStyle('User_defined_list');
        }

        doc.save('Styles.docx');
    };

