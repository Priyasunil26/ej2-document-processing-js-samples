ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    button.appendTo('#createbtn');
    button.element.onclick = function () {
        var doc = ej.docx.WordDocument.create();
        var section = doc.sections[0];
        var table = section.body.appendTable();
        table.resetCells(11, 6);

        var data = [
            ['Supplier ID', 'Company Name', 'Contact Name', 'Address', 'City', 'Country'],
            ['1', 'Exotic Liquids', 'Charlotte Cooper', '49 Gilbert St.', 'London', 'UK'],
            ['2', 'New Orleans Cajun Delights', 'Shelley Burke', 'P.O. Box 78934', 'New Orleans', 'USA'],
            ['3', "Grandma Kelly's Homestead", 'Regina Murphy', '707 Oxford Rd.', 'Ann Arbor', 'USA'],
            ['4', 'Tokyo Traders', 'Yoshi Nagase', '9-8 Sekimai Musashino-shi', 'Tokyo', 'Japan'],
            ['5', "Cooperativa de Quesos 'Las Cabras'", 'Antonio del Valle Saavedra', 'Calle del Rosal 4', 'Oviedo', 'Spain'],
            ['6', "Mayumi's", 'Mayumi Ohno', '92 Setsuko Chuo-ku', 'Osaka', 'Japan'],
            ['7', 'Pavlova, Ltd.', 'Ian Devling', '74 Rose St. Moonie Ponds', 'Melbourne', 'Australia'],
            ['8', 'Specialty Biscuits, Ltd.', 'Peter Wilson', "29 King's Way", 'Manchester', 'UK'],
            ['9', 'PB Knäckebröd AB', 'Lars Peterson', 'Kaloadagatan 13', 'Göteborg', 'Sweden'],
            ['10', 'Refrescos Americanas LTDA', 'Carlos Diaz', 'Av. das Americanas 12.890', 'São Paulo', 'Brazil']
        ];
        for (var row = 0; row < data.length; row++) {
            for (var col = 0; col < data[row].length; col++) {
                table.rows[row].cells[col].appendParagraph().appendText(data[row][col]);
            }
        }

        var builtInStyle = document.getElementById('Radio1');
        if (builtInStyle && builtInStyle.checked) {
            table.applyStyle(ej.docx.BuiltinTableStyle.LightShading);
        } else {
            var borderColor = ej.docx.Color.Black;
            var tableStyle = doc.addTableStyle('Tablestyle');
            tableStyle.tableProperties.rowStripe = 1;
            tableStyle.tableProperties.columnStripe = 1;
            tableStyle.tableProperties.leftIndent = 0;

            tableStyle.tableProperties.paddings.top = 0;
            tableStyle.tableProperties.paddings.bottom = 0;
            tableStyle.tableProperties.paddings.left = 5.4;
            tableStyle.tableProperties.paddings.right = 5.4;

            var borders = tableStyle.tableProperties.borders;
            borders.top.borderType = ej.docx.BorderStyle.Single;
            borders.top.lineWidth = 1;
            borders.top.color = ej.docx.Color.AliceBlue;

            var otherBorders = [borders.bottom, borders.left, borders.right, borders.horizontal];
            for (var i = 0; i < otherBorders.length; i++) {
                otherBorders[i].borderType = ej.docx.BorderStyle.Single;
                otherBorders[i].lineWidth = 1;
                otherBorders[i].color = borderColor;
            }
            borders.space = 0;

            var firstRowStyle = tableStyle.conditionalFormattingStyles.add(ej.docx.ConditionalFormattingType.FirstRow);
            firstRowStyle.characterFormat.bold = true;
            firstRowStyle.characterFormat.textColor = ej.docx.Color.White;
            firstRowStyle.cellProperties.backgroundColor = ej.docx.Color.Blue;

            var firstColumnStyle = tableStyle.conditionalFormattingStyles.add(ej.docx.ConditionalFormattingType.FirstColumn);
            firstColumnStyle.characterFormat.bold = true;

            var oddRowBandingStyle = tableStyle.conditionalFormattingStyles.add(ej.docx.ConditionalFormattingType.OddRowBand);
            oddRowBandingStyle.cellProperties.backgroundColor = ej.docx.Color.WhiteSmoke;

            table.applyStyle('Tablestyle');
        }

        doc.save('TableStyles.docx');
    };

