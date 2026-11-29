ej.base.enableRipple(window.ripple)

    var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    var INTERNET_SALES = [226170, 212259, 181079, 188809, 198195, 235524, 185786, 196745, 164897, 175673, 212896, 325634];
    var RESELLER_SALES = [170234, 189456, 168795, 143567, 163567, 163546, 143787, 149898, 153784, 164289, 172453, 223430];
    var UNIT_PRICES = [202, 204, 191, 223, 203, 185, 198, 196, 220, 218, 299, 185];
    var CUSTOMERS = [1861, 1522, 1410, 1488, 1781, 2155, 1657, 1767, 1448, 1556, 1928, 2956];
    var KPI_COLORS = ['9BC2E6', 'F4B084', 'FFD966', 'A9D08E'];
    var GRID_COLOR = 'BFBFBF';
    var GRAY_TEXT = '7F7F7F';
    var CHART_COLUMN_WIDTHS = [3.44, 11, 11, 0.92, 11, 11, 3.44];

    function edge() {
        return { style: ej.xlsx.BorderStyle.Thin, color: { rgb: GRID_COLOR } };
    }

    // Label cards have a bottom border, value cards have a top border.
    function cardBorder(bottom) {
        var border = { left: edge(), right: edge() };
        if (bottom) {
            border.bottom = edge();
        } else {
            border.top = edge();
        }
        return border;
    }

    function styleCells(sheet, addresses, style) {
        for (var i = 0; i < addresses.length; i++) {
            sheet.cell(addresses[i]).style = style;
        }
    }

    function applyCardStyle(sheet, addresses, color, label, numberFormat) {
        styleCells(sheet, addresses, {
            font: label ? { color: { rgb: GRAY_TEXT } } : { size: 18, bold: true },
            fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: color } },
            alignment: { horizontal: 'center', vertical: 'center' },
            border: cardBorder(label)
        });
        if (numberFormat) {
            for (var i = 0; i < addresses.length; i++) {
                sheet.cell(addresses[i]).numberFormat = numberFormat;
            }
        }
    }

    function columnWidthInPoints(widthChars) {
        var widthPixels = Math.floor(((256 * widthChars + Math.floor(128 / 7)) / 256) * 7);
        return widthPixels * 0.75;
    }

    function addMonthlyChart(sheet, type, startRow, endRow, dataRange) {
        var chartWidth = 0;
        for (var i = 0; i < CHART_COLUMN_WIDTHS.length; i++) {
            chartWidth += columnWidthInPoints(CHART_COLUMN_WIDTHS[i]);
        }
        var chartHeight = (endRow - startRow - 2) * 15;
        return sheet.addChart(type, startRow, 1, chartWidth, chartHeight, dataRange);
    }

    function populateDataSheet(dataSheet) {
        dataSheet.setColumnWidth(2, 23);
        dataSheet.setColumnWidth(3, 23);
        dataSheet.setColumnWidth(4, 10);
        dataSheet.setColumnWidth(5, 10);

        var headers = ['Months', 'Internet Sales Amount', 'Reseller Sales Amount', 'Unit Price', 'Customers'];
        var row, column;
        for (column = 1; column <= headers.length; column++) {
            dataSheet.cell(1, column).value = headers[column - 1];
        }

        for (var index = 0; index < MONTHS.length; index++) {
            row = index + 2;
            dataSheet.cell(row, 1).value = MONTHS[index];
            dataSheet.cell(row, 2).number = INTERNET_SALES[index];
            dataSheet.cell(row, 3).number = RESELLER_SALES[index];
            dataSheet.cell(row, 4).number = UNIT_PRICES[index];
            dataSheet.cell(row, 5).number = CUSTOMERS[index];
        }

        dataSheet.cell('A14').value = 'Total';
        dataSheet.cell('B14').formula = '=SUM(B2:B13)';
        dataSheet.cell('C14').formula = '=SUM(C2:C13)';
        dataSheet.cell('D14').formula = '=AVERAGE(D2:D13)';
        dataSheet.cell('E14').formula = '=SUM(E2:E13)';

        dataSheet.cell('B17').value = '2018 Sales';
        dataSheet.cell('C17').number = 3845634;
        dataSheet.cell('B18').value = '2018 Sales';
        dataSheet.cell('C18').formula = '=B14+C14';
        dataSheet.cell('B19').value = 'Gain %';
        dataSheet.cell('C19').formula = '=(C18-C17)/10000000';
        dataSheet.cell('C19').numberFormat = '0.00%';
        dataSheet.cell('C17').numberFormat = '_($ #,##0.00';
        dataSheet.cell('C18').numberFormat = '_($ #,##0.00';

        for (row = 2; row <= 14; row++) {
            for (column = 2; column <= 4; column++) {
                dataSheet.cell(row, column).numberFormat = '_($ #,##0.00';
            }
        }
        var greenHeaderStyle = {
            font: { bold: true },
            fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: 'C6E0B4' } }
        };
        styleCells(dataSheet, ['A1', 'B1', 'C1', 'D1', 'E1'], greenHeaderStyle);
        styleCells(dataSheet, ['A14', 'B14', 'C14', 'D14', 'E14'], greenHeaderStyle);
    }

    function addDashboardCards(sheet) {
        var merges = ['B14:C14', 'B15:C15', 'B17:C17', 'B18:C18', 'E14:F14', 'E15:F15', 'E17:F17', 'E18:F18'];
        for (var i = 0; i < merges.length; i++) {
            sheet.range(merges[i]).merge();
        }

        sheet.cell('B14').value = '$ 4.51 M';
        sheet.cell('E14').formula = '=Data!D14';
        sheet.cell('B17').formula = '=Data!C19';
        sheet.cell('E17').formula = '=Data!E14';
        sheet.cell('B15').value = 'Sales Amount';
        sheet.cell('E15').value = 'Average Unit Price';
        sheet.cell('B18').value = 'Gross Profit Margin';
        sheet.cell('E18').value = 'Customer Count';

        applyCardStyle(sheet, ['B14', 'C14'], KPI_COLORS[0], false, '$#,##0.00');
        applyCardStyle(sheet, ['E14', 'F14'], KPI_COLORS[1], false, '$#,##0.00');
        applyCardStyle(sheet, ['B17', 'C17'], KPI_COLORS[2], false, '0.00%');
        applyCardStyle(sheet, ['E17', 'F17'], KPI_COLORS[3], false, '#,###');
        applyCardStyle(sheet, ['B15', 'C15'], KPI_COLORS[0], true);
        applyCardStyle(sheet, ['E15', 'F15'], KPI_COLORS[1], true);
        applyCardStyle(sheet, ['B18', 'C18'], KPI_COLORS[2], true);
        applyCardStyle(sheet, ['E18', 'F18'], KPI_COLORS[3], true);
    }

    function createYearlySalesWorkbook() {
        var workbook = ej.xlsx.Workbook.create();
        var sheet = workbook.activeSheet;
        sheet.name = 'Sales Report';
        sheet.isGridLinesVisible = false;
        var dataSheet = workbook.addSheet('Data');

        var index, row;
        for (index = 0; index < CHART_COLUMN_WIDTHS.length; index++) {
            sheet.setColumnWidth(index + 1, CHART_COLUMN_WIDTHS[index]);
        }
        sheet.setRowHeight(1, 22.5);
        for (row = 2; row <= 32; row++) {
            sheet.setRowHeight(row, 15);
        }
        sheet.setRowHeight(13, 12);
        sheet.setRowHeight(14, 21);
        sheet.setRowHeight(15, 15);
        sheet.setRowHeight(16, 3);
        sheet.setRowHeight(17, 21);
        sheet.setRowHeight(18, 15);
        sheet.setRowHeight(19, 12);

        sheet.range('A1:G1').merge();
        sheet.cell('A1').value = 'Yearly Sales';
        sheet.cell('A1').style = {
            font: { size: 14, bold: true },
            fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: KPI_COLORS[0] } },
            alignment: { horizontal: 'center', vertical: 'center' }
        };

        populateDataSheet(dataSheet);
        addDashboardCards(sheet);
        sheet.cell('G30').value = '.';

        // Stacked column chart of the internet sales.
        var stackedColumnChart = addMonthlyChart(sheet, ej.xlsx.ChartType.ColumnStacked, 2, 13, 'Data!$A$1:$B$13');
        stackedColumnChart.isSeriesInRows = false;
        stackedColumnChart.chartTitle = 'Internet Sales Amount';
        stackedColumnChart.hasTitle = true;
        stackedColumnChart.chartTitleArea.bold = true;
        stackedColumnChart.chartTitleArea.size = 16;
        stackedColumnChart.hasLegend = true;
        stackedColumnChart.legend.position = ej.xlsx.LegendPosition.Bottom;
        stackedColumnChart.primaryValueAxis.numberFormat = '$#,###';
        stackedColumnChart.primaryValueAxis.hasMajorGridLines = false;
        stackedColumnChart.primaryCategoryAxis.hasMajorGridLines = false;
        stackedColumnChart.primaryCategoryAxis.majorTickMark = ej.xlsx.TickMarkType.None;
        stackedColumnChart.primaryCategoryAxis.minorTickMark = ej.xlsx.TickMarkType.None;
        stackedColumnChart.chartArea.fill.type = ej.xlsx.ChartFillType.Solid;
        stackedColumnChart.chartArea.fill.foreColor = 'FFFFFF';
        stackedColumnChart.chartArea.line.color = 'FFFFFF';
        stackedColumnChart.series[0].serieFormat.fill.type = ej.xlsx.ChartFillType.Solid;
        stackedColumnChart.series[0].serieFormat.fill.foreColor = '4472C4';
        stackedColumnChart.series[0].serieFormat.line.color = '4472C4';

        // Line chart comparing internet and reseller sales.
        var comparisonChart = addMonthlyChart(sheet, ej.xlsx.ChartType.Line, 20, 32, 'Data!$A$1:$C$13');
        comparisonChart.isSeriesInRows = false;
        comparisonChart.chartTitle = 'Internet Sales vs Reseller Sales';
        comparisonChart.hasTitle = true;
        comparisonChart.chartTitleArea.bold = true;
        comparisonChart.chartTitleArea.size = 11;
        comparisonChart.chartTitleArea.color = '666666';
        comparisonChart.hasLegend = true;
        comparisonChart.legend.position = ej.xlsx.LegendPosition.Bottom;
        comparisonChart.legend.textArea.size = 9;
        comparisonChart.legend.textArea.color = '666666';
        comparisonChart.primaryValueAxis.numberFormat = '$#,###';
        comparisonChart.primaryValueAxis.hasMajorGridLines = false;
        comparisonChart.primaryCategoryAxis.hasMajorGridLines = false;
        comparisonChart.primaryCategoryAxis.majorTickMark = ej.xlsx.TickMarkType.None;
        comparisonChart.primaryCategoryAxis.minorTickMark = ej.xlsx.TickMarkType.None;
        comparisonChart.chartArea.fill.type = ej.xlsx.ChartFillType.Solid;
        comparisonChart.chartArea.fill.foreColor = 'FFFFFF';
        comparisonChart.chartArea.line.color = 'FFFFFF';
        var comparisonSeriesColors = ['4472C4', 'ED7D31'];
        for (index = 0; index < comparisonChart.series.length; index++) {
            comparisonChart.series[index].serieFormat.line.color = comparisonSeriesColors[index];
        }

        return workbook;
    }

    function downloadWorkbook(bytes) {
        var blob = new Blob([bytes.slice().buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        var objectUrl = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = objectUrl;
        link.download = 'YearlySales.xlsx';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.setTimeout(function () {
            URL.revokeObjectURL(objectUrl);
        }, 1000);
    }

    var button = new ej.buttons.Button();
    button.appendTo('#yearlysalesbtn');
    button.element.onclick = function () {
        var errorMessage = document.getElementById('yearlysales-error');
        errorMessage.style.display = 'none';
        errorMessage.textContent = '';
        Promise.resolve().then(function () {
            return createYearlySalesWorkbook().save();
        }).then(function (bytes) {
            downloadWorkbook(bytes);
        }).catch(function (error) {
            errorMessage.textContent = error instanceof Error ? error.message : 'Unable to generate the yearly sales workbook.';
            errorMessage.style.display = 'inline';
            console.error('Failed to generate the Yearly Sales workbook.', error);
        });
    };

