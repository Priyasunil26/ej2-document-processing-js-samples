ej.base.enableRipple(window.ripple)

    function createFormulaWorkbook() {
        var workbook = ej.xlsx.Workbook.create();
        var sheet = workbook.activeSheet;
        var row, column;

        for (row = 1; row <= 15; row++) {
            for (column = 1; column <= 5; column++) {
                sheet.cell(row, column).style = { font: { name: 'Tahoma' } };
            }
        }

        sheet.range('B1:E1').merge();
        sheet.cell('B1').text = 'Excel formula support';
        sheet.cell('B1').style = { font: { name: 'Tahoma', bold: true, size: 14 } };

        // Row 2 holds the values, row 3 adds 100 to each of them.
        sheet.cell('A2').text = 'Array formulas';
        sheet.cell('A2').style = { font: { name: 'Tahoma', bold: true, size: 14 } };
        var values = [10, 20, 30, 40];
        for (var index = 0; index < values.length; index++) {
            sheet.cell(2, index + 2).number = values[index];
            sheet.cell(3, index + 2).formula = String.fromCharCode(66 + index) + '2+100';
        }

        sheet.cell('A5').text = 'Formula';
        sheet.cell('B5').text = 'Result';
        sheet.cell('A5').style = { font: { name: 'Tahoma', bold: true, size: 14 } };
        sheet.cell('B5').style = { font: { name: 'Tahoma', bold: true, size: 14 } };

        sheet.cell('A7').text = 'ABS(ABS(-B3))';
        sheet.cell('B7').formula = 'ABS(ABS(-B3))';
        sheet.cell('C7').number = 10;

        sheet.cell('A9').text = 'SUM(B3,C3)';
        sheet.cell('B9').formula = 'SUM(B3,C3)';
        sheet.cell('C9').number = 10;

        sheet.cell('A11').text = 'MIN({10,20,30;5,15,35;6,16,36})';
        sheet.cell('B11').formula = 'MIN({10,20,30;5,15,35;6,16,36})';

        sheet.cell('A13').text = 'LOOKUP(B3,B3:E8)';
        sheet.cell('B13').formula = 'LOOKUP(B3,B3:E3)';

        sheet.cell('A15').text = 'C7+C9';
        sheet.cell('B15').formula = 'C7+C9';

        sheet.setColumnWidth(1, 45);
        return workbook;
    }

    function downloadWorkbook(bytes) {
        var blob = new Blob([bytes.slice().buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'Formulas.xlsx';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    }

    // Read Formula: set a formula on a cell and show it with its calculated value.
    var readButton = new ej.buttons.Button();
    readButton.appendTo('#readformula');
    readButton.element.onclick = function () {
        var workbook = ej.xlsx.Workbook.create();
        var sheet = workbook.activeSheet;
        var firstValue = 10;
        var secondValue = 10;
        sheet.cell('A1').number = firstValue;
        sheet.cell('B1').number = secondValue;
        sheet.cell('C1').formula = 'A1+B1';

        var computedValue = document.getElementById('computedvalue');
        var formulaString = document.getElementById('formulastring');
        if (computedValue) {
            computedValue.textContent = String(firstValue + secondValue);
        }
        if (formulaString) {
            formulaString.textContent = '=' + (sheet.cell('C1').formula || '');
        }
    };

    // Write Formula: generate and download a workbook with several formulas.
    var writeButton = new ej.buttons.Button();
    writeButton.appendTo('#writeformula');
    writeButton.element.onclick = function () {
        writeButton.disabled = true;
        Promise.resolve().then(function () {
            return createFormulaWorkbook().save();
        }).then(function (bytes) {
            downloadWorkbook(bytes);
        }).catch(function (error) {
            
        }).then(function () {
            writeButton.disabled = false;
        });
    };

