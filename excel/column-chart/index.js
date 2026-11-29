ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    button.appendTo('#columnchartbtn');
    button.element.onclick = function () {
        // Create a new workbook
        var workbook = ej.xlsx.Workbook.create();
        var sheet = workbook.activeSheet;
        // Write and format the sales report data into the worksheet
        sheet.range('A1:C1').merge();
        sheet.cell('A1').value = 'Sales Report';
        sheet.cell('A2').value = 'Items';
        sheet.cell('B2').value = 'Amount (in $)';
        sheet.cell('C2').value = 'Count';
        var items = ['Beverages', 'Condiments', 'Confections', 'Dairy Products', 'Grains/Cereals'];
        var amounts = [2776, 1077, 2287, 1368, 3325];
        var counts = [925, 378, 880, 581, 189];
        for (var i = 0; i < items.length; i++) {
            sheet.cell(3 + i, 1).value = items[i];
            sheet.cell(3 + i, 2).number = amounts[i];
            sheet.cell(3 + i, 3).number = counts[i];
            sheet.cell(3 + i, 2).numberFormat = '$#,##0';
            sheet.cell(3 + i, 3).numberFormat = '#,##0';
        }
        // Content-sized widths for A:C (the XLSX API has no auto-fit operation).
        sheet.setColumnWidth(1, 24);
        sheet.setColumnWidth(2, 18);
        sheet.setColumnWidth(3, 14);
        sheet.setRowHeight(1, 32);
        sheet.setRowHeight(2, 24);
        var cellBorder = {
            left: { style: 'thin', color: { rgb: 'E6E6E6' } },
            right: { style: 'thin', color: { rgb: 'E6E6E6' } },
            top: { style: 'thin', color: { rgb: 'E6E6E6' } },
            bottom: { style: 'thin', color: { rgb: 'E6E6E6' } }
        };
        sheet.cell('A1').style = {
            font: { name: 'Verdana', bold: true, size: 24, color: { rgb: 'FFFFFF' } },
            fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: '1F4E78' } },
            alignment: { horizontal: 'center', vertical: 'center' },
            border: cellBorder
        };
        for (var col = 1; col <= 3; col++) {
            sheet.cell(2, col).style = {
                font: { name: 'Verdana', bold: true, size: 12, color: { rgb: '000000' } },
                fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: 'F5F5F5' } },
                alignment: { horizontal: col === 1 ? 'left' : 'right', vertical: 'center' },
                border: cellBorder
            };
            for (var row2 = 3; row2 <= 7; row2++) {
                sheet.cell(row2, col).style = {
                    font: { name: 'Verdana', size: 11, color: { rgb: '000000' } },
                    fill: {
                        type: 'pattern',
                        patternType: 'solid',
                        fgColor: { rgb: '9BC2E6' }
                    },
                    alignment: { horizontal: col === 1 ? 'left' : 'right', vertical: 'center' },
                    border: cellBorder
                };
            }
        }
        // Re-apply number formats after style (style assignment can drop them)
        for (var row3 = 3; row3 <= 7; row3++) {
            sheet.cell(row3, 2).numberFormat = '$#,##0';
            sheet.cell(row3, 3).numberFormat = '#,##0';
        }
        // Add a clustered column chart below the data using both numeric columns
        var chart = sheet.addChart(
            ej.xlsx.ChartType.ColumnClustered,
            10, 1, 560, 340,
            'Sheet1!$A$2:$C$7'
        );
        chart.chartTitle = 'Sales Report';
        chart.hasTitle = true;
        chart.hasLegend = true;
        chart.legend.position = ej.xlsx.LegendPosition.Bottom;
        chart.chartTitleArea.size = 16;
        chart.chartTitleArea.bold = true;
        chart.chartArea.fill.type = ej.xlsx.ChartFillType.Solid;
        chart.chartArea.fill.foreColor = 'FFFFFF';
        chart.plotArea.fill.type = ej.xlsx.ChartFillType.Solid;
        chart.plotArea.fill.foreColor = 'F7FBFF';
        chart.plotArea.line.color = 'B4C7E7';
        chart.plotArea.line.weightPt = 1;

        // Category (X) axis: draw it and title it 'Items'
        var categoryAxis = chart.primaryCategoryAxis;
        categoryAxis.visible = true;
        categoryAxis.title = 'Items';
        categoryAxis.titleArea.bold = true;
        categoryAxis.titleArea.size = 12;
        categoryAxis.hasMajorGridLines = false;
        categoryAxis.majorTickMark = ej.xlsx.TickMarkType.Outside;
        categoryAxis.minorTickMark = ej.xlsx.TickMarkType.None;

        // Value (Y) axis: draw it, title it 'Amount / Count', and grid the
        // plot against it
        var valueAxis = chart.primaryValueAxis;
        valueAxis.visible = true;
        valueAxis.title = 'Amount / Count';
        valueAxis.titleArea.bold = true;
        valueAxis.titleArea.size = 12;
        valueAxis.hasMajorGridLines = true;
        valueAxis.majorTickMark = ej.xlsx.TickMarkType.Outside;
        valueAxis.minorTickMark = ej.xlsx.TickMarkType.None;
        valueAxis.numberFormat = '#,##0';

        // Data labels and distinct colors for both numeric series
        var seriesColors = ['4472C4', 'ED7D31'];
        for (var i2 = 0; i2 < chart.series.length; i2++) {
            var series = chart.series[i2];
            series.dataLabels.isValue = true;
            series.dataLabels.position = ej.xlsx.DataLabelPosition.OutsideEnd;
            series.dataLabels.textArea.size = 8;
            series.dataLabels.textArea.bold = false;
            series.serieFormat.fill.type = ej.xlsx.ChartFillType.Solid;
            series.serieFormat.fill.foreColor = seriesColors[i2] || '4472C4';
            series.serieFormat.line.color = seriesColors[i2] || '4472C4';
        }

        // Save and download the XLSX
        workbook.save().then(function (bytes) {
            var blob = new Blob([bytes.slice().buffer], { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
            var a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'ColumnChart.xlsx';
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(a.href);
        });
    };

