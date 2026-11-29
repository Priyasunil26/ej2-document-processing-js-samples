ej.base.enableRipple(window.ripple)

    var CATEGORIES = [
        'Venue',
        'Seating & Decor',
        'Technical team',
        'Performers',
        "Performer's transport",
        "Performer's stay",
        'Marketing'
    ];
    var EXPECTED_COSTS = [16250, 1600, 1000, 12400, 3000, 4500, 3000];
    var ACTUAL_COSTS = [17500, 1828, 800, 14000, 2600, 4464, 2700];
    var HEADER_FILL = 'D9E1F2';
    var TOTAL_FILL = '8EA9DB';
    var GRID_BORDER = 'BFBFBF';
    var COLUMN_WIDTHS = [19.86, 14.38, 12.98, 25, 8.82];
    var ROW_HEIGHT = 20.2;
    var CHART_END_ROW_HEIGHT = 53;

    function applyStyle(sheet, addresses, style) {
        for (var i = 0; i < addresses.length; i++) {
            sheet.cell(addresses[i]).style = style;
        }
    }

    function downloadWorkbook(bytes) {
        var blob = new Blob([bytes.slice().buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'ExpenseReport.xlsx';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    }

    function createExpenseReport() {
        var workbook = ej.xlsx.Workbook.create();
        var sheet = workbook.activeSheet;
        sheet.name = 'Budget';
        sheet.isGridLinesVisible = false;

        var row, column;
        for (var w = 0; w < COLUMN_WIDTHS.length; w++) {
            sheet.setColumnWidth(w + 1, COLUMN_WIDTHS[w]);
        }
        for (row = 1; row <= 18; row++) {
            sheet.setRowHeight(row, ROW_HEIGHT);
        }
        sheet.setRowHeight(9, CHART_END_ROW_HEIGHT);

        // Header, body and total row styles.
        var headerFill = { type: 'pattern', patternType: 'solid', fgColor: { rgb: HEADER_FILL } };
        applyStyle(sheet, ['A10'], {
            font: { bold: true },
            fill: headerFill,
            alignment: { horizontal: 'left', vertical: 'center' }
        });
        applyStyle(sheet, ['B10', 'C10', 'D10'], {
            font: { bold: true },
            fill: headerFill,
            alignment: { horizontal: 'right', vertical: 'center' }
        });
        applyStyle(sheet, ['A11', 'A12', 'A13', 'A14', 'A15', 'A16', 'A17'], { alignment: { vertical: 'center' } });
        for (row = 11; row <= 17; row++) {
            for (column = 1; column <= 4; column++) {
                sheet.cell(row, column).style = {
                    border: { bottom: { style: ej.xlsx.BorderStyle.Thin, color: { rgb: GRID_BORDER } } }
                };
            }
        }
        applyStyle(sheet, ['A18', 'B18', 'C18', 'D18'], {
            font: { bold: true },
            fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: TOTAL_FILL } },
            alignment: { vertical: 'center' }
        });

        sheet.cell('A10').value = 'Category';
        sheet.cell('B10').value = 'Expected cost';
        sheet.cell('C10').value = 'Actual Cost';
        sheet.cell('D10').value = 'Difference';

        for (var index = 0; index < CATEGORIES.length; index++) {
            var r = index + 11;
            sheet.cell(r, 1).value = CATEGORIES[index];
            sheet.cell(r, 2).number = EXPECTED_COSTS[index];
            sheet.cell(r, 3).number = ACTUAL_COSTS[index];
            sheet.cell(r, 4).formula = '=IF(C' + r + '>B' + r + ',C' + r + '-B' + r + ',B' + r + '-C' + r + ')';
        }
        sheet.cell('A18').value = 'Total';
        sheet.cell('B18').formula = '=SUM(B11:B17)';
        sheet.cell('C18').formula = '=SUM(C11:C17)';
        sheet.cell('D18').formula = '=IF(C18>B18,C18-B18,B18-C18)';

        // Number formats are applied after styles so they are not overwritten.
        for (row = 11; row <= 17; row++) {
            for (column = 2; column <= 4; column++) {
                sheet.cell(row, column).numberFormat = '$#,###';
            }
        }
        sheet.cell('D11').numberFormat = '[Red]($#,###)';
        sheet.cell('D12').numberFormat = '[Red]($#,###)';
        sheet.cell('D14').numberFormat = '[Red]($#,###)';
        sheet.cell('A18').numberFormat = '$#,###';
        sheet.cell('B18').numberFormat = '$#,###';
        sheet.cell('C18').numberFormat = '$#,###';
        sheet.cell('D18').numberFormat = '[Red]($#,###)';

        // Pie chart of the expected costs.
        var chart = sheet.addChart(ej.xlsx.ChartType.Pie, 1, 1, 360, 190, 'Budget!$A$11:$B$17');
        chart.isSeriesInRows = false;
        chart.chartTitle = 'Event Expenses';
        chart.hasTitle = true;
        chart.chartTitleArea.bold = true;
        chart.chartTitleArea.size = 16;
        chart.chartArea.line.color = undefined;
        chart.chartArea.line.weightPt = undefined;

        return workbook;
    }

    var button = new ej.buttons.Button();
    button.appendTo('#expensereportbtn');
    button.element.onclick = function () {
        var errorMessage = document.getElementById('expensereport-error');
        errorMessage.style.display = 'none';
        errorMessage.textContent = '';
        Promise.resolve().then(function () {
            return createExpenseReport().save();
        }).then(function (bytes) {
            downloadWorkbook(bytes);
        }).catch(function (error) {
            errorMessage.textContent = error instanceof Error ? error.message : 'Unable to generate the expense report workbook.';
            errorMessage.style.display = 'inline';
            console.error('Failed to generate the Expense Report workbook.', error);
        });
    };

