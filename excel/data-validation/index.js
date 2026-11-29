ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    button.appendTo('#datavalidationbtn');
    button.element.onclick = function () {
        // Create a single worksheet containing all validation examples.
        var workbook = ej.xlsx.Workbook.create();
        var sheet = workbook.activeSheet;

        // Title and validation table headings.
        sheet.range('B2:C2').merge();
        sheet.cell('B2').value = 'Simple Data validation';
        sheet.cell('B5').value = 'Validation criteria';
        sheet.cell('C5').value = 'Validation';
        sheet.cell('B2').style = {
            font: { bold: true, size: 16 },
            alignment: { horizontal: 'center' }
        };
        sheet.cell('B5').style = { font: { bold: true } };
        sheet.cell('C5').style = { font: { bold: true } };

        var validationCells = ['C7', 'C9', 'C11', 'C13', 'C15'];
        for (var i = 0; i < validationCells.length; i++) {
            var cellAddress = validationCells[i];
            sheet.cell(cellAddress).style = {
                border: {
                    left: { style: ej.xlsx.BorderStyle.Medium },
                    right: { style: ej.xlsx.BorderStyle.Medium },
                    top: { style: ej.xlsx.BorderStyle.Medium },
                    bottom: { style: ej.xlsx.BorderStyle.Medium }
                }
            };
        }

        // List validation.
        sheet.cell('B7').value = 'Select an item from the validation list';
        var listValidation = sheet.dataValidations.add('C7');
        listValidation.type = 'list';
        listValidation.firstFormula = '"PDF,XlsIO,DocIO"';
        listValidation.showListDropdown = true;
        listValidation.allowBlank = false;
        listValidation.showErrorMessage = true;
        listValidation.errorTitle = 'ERROR';
        listValidation.error = 'Select PDF, XlsIO, or DocIO from the dropdown list.';
        listValidation.promptTitle = 'Data Validation list';
        listValidation.prompt = 'Select an item from the validation list.';
        listValidation.showInputMessage = true;

        // Whole-number validation.
        sheet.cell('B9').value = 'Enter a Number to validate';
        var numberValidation = sheet.dataValidations.add('C9');
        numberValidation.type = 'whole';
        numberValidation.operator = 'between';
        numberValidation.firstFormula = '0';
        numberValidation.secondFormula = '10';
        numberValidation.showErrorMessage = true;
        numberValidation.errorTitle = 'ERROR';
        numberValidation.error = 'Enter Value between 0 to 10';
        numberValidation.prompt = 'Data Validation using Condition for Numbers';
        numberValidation.showInputMessage = true;

        // Date validation. Excel dates are stored as serial day numbers.
        sheet.cell('B11').value = 'Enter the Date to validate';
        var dateValidation = sheet.dataValidations.add('C11');
        dateValidation.type = 'date';
        dateValidation.operator = 'between';
        dateValidation.firstFormula = '37751';
        dateValidation.secondFormula = '38117';
        dateValidation.showErrorMessage = true;
        dateValidation.errorTitle = 'ERROR';
        dateValidation.error = 'Enter Value between 5/10/2003 to 5/10/2004';
        dateValidation.prompt = 'Data Validation using Condition for Date';
        dateValidation.showInputMessage = true;

        // Text-length validation.
        sheet.cell('B13').value = 'Enter the Text to validate';
        var textValidation = sheet.dataValidations.add('C13');
        textValidation.type = 'textLength';
        textValidation.operator = 'between';
        textValidation.firstFormula = '1';
        textValidation.secondFormula = '6';
        textValidation.showErrorMessage = true;
        textValidation.errorTitle = 'ERROR';
        textValidation.error = 'Retype text length to 6 character';
        textValidation.prompt = 'Data Validation using Condition for TextLength';
        textValidation.showInputMessage = true;

        // Time validation. Excel stores 10:00 and 12:00 as fractions of a day.
        sheet.cell('B15').value = 'Enter the Time to validate';
        var timeValidation = sheet.dataValidations.add('C15');
        timeValidation.type = 'time';
        timeValidation.operator = 'between';
        timeValidation.firstFormula = '0.4166666667';
        timeValidation.secondFormula = '0.5';
        timeValidation.showErrorMessage = true;
        timeValidation.errorTitle = 'ERROR';
        timeValidation.error = 'Enter the Correct time between 10 to 12';
        timeValidation.prompt = 'Data Validation using Condition for Time';
        timeValidation.showInputMessage = true;

        // Equivalent to UsedRange.AutofitColumns/AutofitRows for this fixed sample.
        sheet.setColumnWidth(2, 44);
        sheet.setColumnWidth(3, 20);
        for (var row = 2; row <= 15; row++) {
            sheet.setRowHeight(row, 22);
        }
        sheet.setRowHeight(2, 30);

        workbook.save().then(function (bytes) {
            var blob = new Blob([bytes.slice().buffer], {
                type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
            });
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'DataValidation.xlsx';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(a.href);
        });
    };

