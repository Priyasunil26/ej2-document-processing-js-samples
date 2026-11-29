ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    button.appendTo('#wordShapeBtn');
    button.element.onclick = function () {
        var doc = ej.docx.WordDocument.create();

        function addProcessShape(verticalPosition, text, fillColor) {
            var shape = doc.lastParagraph.appendShape(ej.docx.AutoShapeType.RoundedRectangle, 130, 45);
            shape.horizontalAlignment = ej.docx.HorizontalAlignment.Center;
            shape.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
            shape.verticalOrigin = ej.docx.VerticalOrigin.Page;
            shape.verticalPosition = verticalPosition;
            shape.wrapFormat.allowOverlap = true;
            shape.fillFormat.color = fillColor;
            var para = shape.textBody.appendParagraph();
            para.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
            var format = new ej.docx.CharacterFormat(para);
            format.assign({ bold: true, textColor: ej.docx.Color.White, fontSize: 12, fontName: 'Verdana' });
            para.appendText(text).applyCharacterFormat(format);
        }

        function addArrowShape(verticalPosition) {
            var shape = doc.lastParagraph.appendShape(ej.docx.AutoShapeType.DownArrow, 45, 45);
            shape.horizontalAlignment = ej.docx.HorizontalAlignment.Center;
            shape.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
            shape.verticalOrigin = ej.docx.VerticalOrigin.Page;
            shape.verticalPosition = verticalPosition;
            shape.wrapFormat.allowOverlap = true;
        }

        addProcessShape(50, 'Requirement', ej.docx.Color.Blue);
        addArrowShape(95);
        addProcessShape(140, 'Design', ej.docx.Color.Orange);
        addArrowShape(185);
        addProcessShape(230, 'Execution', ej.docx.Color.Blue);
        addArrowShape(275);
        addProcessShape(320, 'Testing', ej.docx.Color.Violet);
        addArrowShape(365);
        addProcessShape(410, 'Release', ej.docx.Color.PaleVioletRed);

        doc.save('Shapes.docx');
    };

