ej.base.enableRipple(window.ripple)

    var products = [
        { name: 'Alfreds Futterkiste', quarters: [744.6, 162.56, 5079.6, 1249.2] },
        { name: 'Antonio Moreno Taqueria', quarters: [5079.6, 1249.2, 943.89, 349.6] },
        { name: 'Around the Horn', quarters: [1267.5, 1062.5, 744.6, 162.56] },
        { name: 'Bon app', quarters: [1418, 756, 1267.5, 1062.5] },
        { name: 'Eastern Connection', quarters: [4728, 4547.92, 1418, 756] },
        { name: 'Ernst Handel', quarters: [943.89, 349.6, 4728, 4547.92] }
    ];
    var CURRENCY_NUMBER_FORMAT = '_($* #,##0.00_);_($* (#,##0.00);_($* " - "??_);_(@_)';

    function solidFill(rgb) {
        return { type: 'pattern', patternType: 'solid', fgColor: { rgb: rgb } };
    }

    function createWorkbook() {
        var workbook = ej.xlsx.Workbook.create();
        var sheet = workbook.activeSheet;
        var headers = ['Products', 'Qtr1', 'Qtr2', 'Qtr3', 'Qtr4'];
        var row, column;

        for (column = 0; column < headers.length; column++) {
            sheet.cell(1, column + 1).value = headers[column];
        }
        for (row = 0; row < products.length; row++) {
            sheet.cell(row + 2, 1).value = products[row].name;
            for (column = 0; column < products[row].quarters.length; column++) {
                sheet.cell(row + 2, column + 2).number = products[row].quarters[column];
            }
        }

        // Convert the range to a native Excel table with a totals row.
        var table = sheet.tables.add('Table1', 'A1:E7');
        table.totalsRowEnabled = true;
        table.totalsRowShown = true;
        table.columns[0].totalsRowLabel = 'Total';
        for (column = 1; column < table.columns.length; column++) {
            table.columns[column].totalsRowFunction = 'sum';
        }

        var customStyle = document.getElementById('customStyle').checked;
        if (customStyle) {
            // Custom look built with regular cell styles.
            table.style = undefined;
            sheet.cell('A1').style = {
                font: { bold: true, color: { rgb: 'FFFFFF' } },
                fill: solidFill('0070C0')
            };
            for (row = 2; row <= 7; row++) {
                sheet.cell(row, 1).style = { font: { color: { rgb: '808080' } } };
                for (column = 2; column <= 4; column += 2) {
                    sheet.cell(row, column).style = { fill: solidFill('D9E1F2') };
                }
            }
            for (column = 1; column <= 5; column++) {
                sheet.cell(8, column).style = {
                    font: { bold: true, color: { rgb: 'FFFFFF' } },
                    fill: solidFill('0070C0')
                };
            }
        } else {
            // Built-in table style.
            table.style = {
                name: 'TableStyleMedium9',
                showFirstColumn: true,
                showLastColumn: false,
                showRowStripes: true,
                showColumnStripes: true
            };
        }

        for (row = 2; row <= 8; row++) {
            for (column = 2; column <= 5; column++) {
                sheet.cell(row, column).numberFormat = CURRENCY_NUMBER_FORMAT;
            }
        }
        sheet.setColumnWidth(1, 30);
        for (column = 2; column <= 5; column++) {
            sheet.setColumnWidth(column, 14);
        }
        return workbook;
    }

    function downloadWorkbook(bytes) {
        var blob = new Blob([bytes.slice().buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'Tables.xlsx';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    }

    var button = new ej.buttons.Button();
    var isGenerating = false;
    button.appendTo('#tablesbtn');
    button.element.onclick = function () {
        if (isGenerating) {
            return;
        }
        isGenerating = true;
        button.disabled = true;

        function done() {
            button.disabled = false;
            isGenerating = false;
        }

        Promise.resolve().then(function () {
            return createWorkbook().save();
        }).then(function (bytes) {
            downloadWorkbook(bytes);
            done();
        }).catch(function (error) {
            done();
            console.error('Failed to generate the Tables workbook.', error);
        });
    };

