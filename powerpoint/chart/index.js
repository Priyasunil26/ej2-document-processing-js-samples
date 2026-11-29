ej.base.enableRipple(window.ripple)
/* global ej */



    function createAndDownloadChartPresentation() {
        try {
            var presentation = ej.pptx.Presentation.create();
            var slide = presentation.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });

            var chart = slide.shapes.addChart({
                type: ej.pptx.OfficeChartType.ColumnClustered,
                name: 'Crescent City',
                bounds: { x: 1.93 * 72, y: 0.31 * 72, width: 9.48 * 72, height: 6.89 * 72 }
            });

            // Chart title
            chart.chartTitle = 'Crescent City, CA';

            // Populate chartData (1-based row and column indexing)
            // Row 1: Headers
            chart.chartData.setValue(1, 1, 'Month');
            chart.chartData.setValue(1, 2, 'Precipitation,in.');
            chart.chartData.setValue(1, 3, 'Temperature,deg.F');

            var months = ['Jan', 'Feb', 'March', 'Apr', 'May', 'June',
                'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];
            var precipValues = [10.5, 15.7, 15.9, 10.2, 13.1, 13.3, 12.1, 13, 15.5, 13.4, 11.1, 13.8];
            var tempValues = [12.4, 15.8, 9.7, 17.2, 6.5, 13.9, 11.3, 16.7, 8.8, 14.1, 10.6, 7.9];

            for (var i = 0; i < months.length; i++) {
                var row = i + 2;
                chart.chartData.setValue(row, 1, months[i]);
                chart.chartData.setValue(row, 2, precipValues[i]);
                chart.chartData.setValue(row, 3, tempValues[i]);
            }

            // Series and Category configuration using chartData ranges
            var precipSeries = chart.series.add('Precipitation,in.');
            precipSeries.values = chart.chartData.getRange(2, 2, 13, 2);

            var tempSeries = chart.series.add('Temperature,deg.F');
            tempSeries.values = chart.chartData.getRange(2, 3, 13, 3);

            chart.primaryCategoryAxis.categoryLabels = chart.chartData.getRange(2, 1, 13, 1);

            // Axes formatting
            chart.commitPrimaryCategoryAxis({
                hasMajorGridLines: true
            });

            chart.commitPrimaryValueAxis({
                title: 'Precipitation,in.',
                maximumValue: 18,
                numberFormat: '0.0'
            });

            // Series styling
            chart.commitSeriesFormat(0, {
                fill: { type: 'solid', foreColor: 'DDA0DD' },
                line: { color: 'DDA0DD', weightPt: 1 }
            });

            // Legend
            chart.hasLegend = true;
            chart.legend.position = 'bottom';

            // Chart area and Plot area formatting
            chart.chartArea.fill.type = 'solid';
            chart.chartArea.fill.foreColor = 'FFFFFF';

            chart.plotArea.fill.type = 'solid';
            chart.plotArea.fill.foreColor = 'FFFFFF';

            chart.plotArea.line.color = 'D9D9D9';
            chart.plotArea.line.weightPt = 1;

            presentation.save('Chart.pptx');

        } catch (error) {
            console.error('Error generating presentation:', error);
            alert('Failed to generate presentation');
        }
    }

    var button = new ej.buttons.Button();

    button.appendTo('#chartBtn');

    button.element.onclick = function () {
        createAndDownloadChartPresentation();
    };

