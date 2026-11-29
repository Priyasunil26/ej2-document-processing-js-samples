ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    button.appendTo('#wordBarChartBtn');
    button.element.onclick = function () {
        try {
            generate();
        } catch (err) {
            console.error('Generate DOCX failed:', err);
        }
    };
    function generate() {
        var doc = ej.docx.WordDocument.create();
        var section = doc.lastSection;
        section.pageSetup.margins.all = 70;
        var paragraph = section.body.paragraphs[0];
        paragraph.applyStyle(ej.docx.BuiltInStyle.Heading1);
        paragraph.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
        paragraph.appendText('Northwind Management Report').characterFormat.textColor = ej.docx.Color.SteelBlue;
        paragraph = section.body.appendParagraph();
        paragraph.paragraphFormat.beforeSpacing = 20;
        var chart = paragraph.appendChart(ej.docx.ChartType.BarClustered, 490, 300);
        chart.chartTitle = 'Purchase Details';
        chart.chartTitleArea.fontName = 'Calibri';
        chart.chartTitleArea.size = 14;
        var data = [
            ['Gravad lax', 286, 1300], ['Louisiana Hot spiced Okara', 680, 700],
            ['Mascarpone Fabioli', 288, 1280], ['Wimmers gute SemmelKnodel', 200, 1200],
            ['Maxilaku', 731, 2660]
        ];
        chart.chartData.setValue(1, 1, '');
        chart.chartData.setValue(1, 2, 'Sum of Purchases');
        chart.chartData.setValue(1, 3, 'Sum of Future Expenses');
        data.forEach(function (row, i) {
            chart.chartData.setValue(i + 2, 1, row[0]);
            chart.chartData.setValue(i + 2, 2, row[1]);
            chart.chartData.setValue(i + 2, 3, row[2]);
        });
        var purchaseSeries = chart.addSeries('Sum of Purchases');
        purchaseSeries.categoryLabels = chart.chartData.getRange(2, 1, 6, 1);
        purchaseSeries.values = chart.chartData.getRange(2, 2, 6, 2);
        var expenseSeries = chart.addSeries('Sum of Future Expenses');
        expenseSeries.categoryLabels = chart.chartData.getRange(2, 1, 6, 1);
        expenseSeries.values = chart.chartData.getRange(2, 3, 6, 3);
        chart.hasDataTable = true;
        chart.hasLegend = false;
        chart.chartArea.fill.foreColor = '#D0CECE';
        chart.plotArea.fill.foreColor = '#D0CECE';
        doc.save('BarChart.docx');
    }

