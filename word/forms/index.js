ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    button.appendTo('#wordFormsBtn');
    button.element.onclick = function () {
        fetch('https://document.syncfusion.com/content/word-resources/Image.jpg', { cache: 'no-cache' })
            .then(function (res) {
                if (!res.ok) {
                    throw new Error('Failed to fetch image: ' + res.status + ' ' + res.statusText);
                }
                return res.arrayBuffer();
            })
            .then(function (buf) {
                var imageBytes = new Uint8Array(buf);
                var doc = ej.docx.WordDocument.create();

                // Get last section in the document.
                var section = doc.lastSection;

                section.pageSetup.margins.all = 30;
                section.pageSetup.pageSize.width = 600;
                section.pageSetup.pageSize.height = 600;

                var table = section.body.appendTable();
                table.resetCells(1, 2);

                var row = table.rows[0];
                row.height = 25;

                var cellPara = row.cells[0].appendParagraph();

                var picture = cellPara.appendImage(imageBytes);
                picture.height = 80;
                picture.width = 180;

                cellPara = row.cells[1].appendParagraph();

                row.cells[1].cellFormat.verticalAlignment = ej.docx.TableCellVerticalAlignment.Center;
                row.cells[1].cellFormat.backColor = '#ADD7FF';

                var txt = cellPara.appendText('Job Application Form');
                cellPara.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;

                txt.characterFormat.bold = true;
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.fontSize = 18;

                row.cells[0].width = 200;
                row.cells[1].width = 300;

                row.cells[1].cellFormat.borders.borderType = ej.docx.BorderStyle.Single;

                /* General Information */

                table = section.body.appendTable();
                table.tableFormat.paddings.all = 5.4;
                table.resetCells(2, 1);

                row = table.rows[0];
                row.height = 20;
                row.cells[0].width = 500;

                cellPara = row.cells[0].appendParagraph();

                row.cells[0].cellFormat.borders.borderType = ej.docx.BorderStyle.Thick;
                row.cells[0].cellFormat.borders.color = '#9BCDFF';
                row.cells[0].cellFormat.backColor = '#C6E3FF';
                row.cells[0].cellFormat.verticalAlignment = ej.docx.TableCellVerticalAlignment.Center;

                txt = cellPara.appendText(' General Information');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.bold = true;
                txt.characterFormat.fontSize = 11;

                row = table.rows[1];
                row.cells[0].width = 500;
                row.cells[0].cellFormat.borders.borderType = ej.docx.BorderStyle.Single;
                row.cells[0].cellFormat.borders.color = '#9BCDFF';
                row.cells[0].cellFormat.backColor = '#DEEFFF';

                cellPara = row.cells[0].appendParagraph();
                txt = cellPara.appendText(' Full Name: ');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.fontSize = 11;

                var txtField = cellPara.appendTextFormField('John');
                txtField.textRange.characterFormat.textColor = ej.docx.Color.MidnightBlue;
                txtField.textRange.characterFormat.fontName = 'Arial';
                txtField.textRange.characterFormat.fontSize = 11;

                cellPara = row.cells[0].appendParagraph();
                txt = cellPara.appendText(' Birth Date: ');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.fontSize = 11;

                txtField = cellPara.appendTextFormField('BirthDayField', new Date().toLocaleDateString());

                txtField.stringFormat = 'M/d/yyyy';
                txtField.type = ej.docx.TextFormFieldType.DateText;

                txtField.textRange.characterFormat.textColor = ej.docx.Color.MidnightBlue;
                txtField.textRange.characterFormat.fontName = 'Arial';
                txtField.textRange.characterFormat.fontSize = 11;

                txtField.characterFormat.textColor = ej.docx.Color.MidnightBlue;
                txtField.characterFormat.fontName = 'Arial';
                txtField.characterFormat.fontSize = 11;

                cellPara = row.cells[0].appendParagraph();
                txt = cellPara.appendText(' Address: ');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.fontSize = 11;

                txtField = cellPara.appendTextFormField('221b Baker Street');
                txtField.type = ej.docx.TextFormFieldType.RegularText;

                txtField.textRange.characterFormat.textColor = ej.docx.Color.MidnightBlue;
                txtField.textRange.characterFormat.fontName = 'Arial';
                txtField.textRange.characterFormat.fontSize = 11;

                cellPara = row.cells[0].appendParagraph();
                txt = cellPara.appendText(' Phone: ');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.fontSize = 11;

                txtField = cellPara.appendTextFormField('(206)555-3412');

                txtField.textRange.characterFormat.textColor = ej.docx.Color.MidnightBlue;
                txtField.textRange.characterFormat.fontName = 'Arial';
                txtField.textRange.characterFormat.fontSize = 11;

                cellPara = row.cells[0].appendParagraph();
                txt = cellPara.appendText(' Email: ');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.fontSize = 11;

                txtField = cellPara.appendTextFormField('John@company.com');

                txtField.textRange.characterFormat.textColor = ej.docx.Color.MidnightBlue;
                txtField.textRange.characterFormat.fontName = 'Arial';
                txtField.textRange.characterFormat.fontSize = 11;

                /* Educational Qualification */

                table = section.body.appendTable();
                table.resetCells(2, 1);
                table.tableFormat.paddings.all = 5.4;

                row = table.rows[0];
                row.height = 20;
                row.cells[0].width = 500;

                cellPara = row.cells[0].appendParagraph();

                row.cells[0].cellFormat.borders.borderType = ej.docx.BorderStyle.Thick;
                row.cells[0].cellFormat.borders.color = '#9BCDFF';
                row.cells[0].cellFormat.backColor = '#C6E3FF';
                row.cells[0].cellFormat.verticalAlignment = ej.docx.TableCellVerticalAlignment.Center;

                txt = cellPara.appendText(' Educational Qualification');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.bold = true;
                txt.characterFormat.fontSize = 11;

                row = table.rows[1];
                cellPara = row.cells[0].appendParagraph();

                row.cells[0].width = 500;
                row.cells[0].cellFormat.borders.borderType = ej.docx.BorderStyle.Single;
                row.cells[0].cellFormat.borders.color = '#9BCDFF';
                row.cells[0].cellFormat.backColor = '#DEEFFF';

                txt = cellPara.appendText(' Type: ');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.fontSize = 11;

                var dropField = cellPara.appendDropDownFormField();

                dropField.dropDownItems.add('Higher');
                dropField.dropDownItems.add('Vocational');
                dropField.dropDownItems.add('Universal');

                cellPara = row.cells[0].appendParagraph();

                txt = cellPara.appendText(' Institution: ');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.fontSize = 11;

                txtField = cellPara.appendTextFormField('Michigan University');

                txtField.textRange.characterFormat.textColor = ej.docx.Color.MidnightBlue;
                txtField.textRange.characterFormat.fontName = 'Arial';
                txtField.characterFormat.fontSize = 11;

                cellPara = row.cells[0].appendParagraph();

                txt = cellPara.appendText(' Programming Languages:');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.fontSize = 11;

                cellPara = row.cells[0].appendParagraph();

                txt = cellPara.appendText('     C#:          ');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.fontSize = 9;

                dropField = cellPara.appendDropDownFormField();

                dropField.dropDownItems.add('Perfect');
                dropField.dropDownItems.add('Good');
                dropField.dropDownItems.add('Excellent');

                cellPara = row.cells[0].appendParagraph();

                txt = cellPara.appendText('     VB:          ');
                txt.characterFormat.fontName = 'Arial';
                txt.characterFormat.fontSize = 9;

                dropField = cellPara.appendDropDownFormField();

                dropField.dropDownItems.add('Perfect');
                dropField.dropDownItems.add('Good');
                dropField.dropDownItems.add('Excellent');

                doc.save('Forms.docx');
            });
    };

