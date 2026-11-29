ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    button.appendTo('#wordPieChartBtn');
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
        var paragraph = section.body.paragraphs[0];
        var chart = paragraph.appendChart(ej.docx.ChartType.Pie, 446, 270);
        chart.chartTitle = 'Best Selling Products';
        chart.chartTitleArea.fontName = 'Calibri';
        chart.chartTitleArea.size = 14;
        var data = [
            ['Phyllis Lapin', 141.396], ['Stanley Hudson', 80.368], ['Bernard Shah', 71.155],
            ['Patricia Lincoln', 47.234], ['Camembert Pierrot', 46.825], ['Thomas Hardy', 42.593],
            ['Hanna Moos', 41.819], ['Alice Mutton', 32.698], ['Christina Berglund', 29.171],
            ['Elizabeth Lincoln', 25.696]
        ];
        chart.chartData.setValue(1, 1, '');
        chart.chartData.setValue(1, 2, 'Sales');
        data.forEach(function (row, i) {
            chart.chartData.setValue(i + 2, 1, row[0]);
            chart.chartData.setValue(i + 2, 2, row[1]);
        });
        var pieSeries = chart.addSeries('Sales');
        pieSeries.categoryLabels = chart.chartData.getRange(2, 1, 11, 1);
        pieSeries.values = chart.chartData.getRange(2, 2, 11, 2);
        pieSeries.dataLabels.isPercentage = true;
        pieSeries.dataLabels.position = ej.docx.DataLabelPosition.OutsideEnd;
        chart.chartArea.fill.foreColor = '#D3D3D3';
        chart.plotArea.fill.foreColor = '#D3D3D3';
        doc.save('PieChart.docx');
    }

