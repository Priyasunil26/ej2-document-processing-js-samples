ej.base.enableRipple(window.ripple)

    function createAndDownloadTablePresentation() {
        try {
            // Create a presentation instance.
            var presentation = ej.pptx.Presentation.create();

            // Add a blank slide.
            var slide = presentation.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });

            // --- Title Text Box ---
            var titleTextBox = slide.shapes.addTextBox({
                bounds: {
                    x: 1.17 * 72,
                    y: 0,
                    width: 11 * 72,
                    height: 1.76 * 72
                },
                name: 'Title'
            });

            var titleTextBody = titleTextBox.textBody;
            var titleParagraph = titleTextBody ? titleTextBody.addParagraph() : null;

            if (titleParagraph) {
                titleParagraph.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Center;

                var titleTextPart = titleParagraph.addTextPart('TARGET VS PERFORMANCE');
                titleTextPart.font.fontName = 'Arial';
                titleTextPart.font.fontSize = 28;
                titleTextPart.font.bold = true;
            }

            // --- Table ---
            var table = slide.shapes.addTable({
                rows: 10,
                columns: 9,
                title: 'PerformanceTable',
                bounds: {
                    x: 0.86 * 72,
                    y: 1.33 * 72,
                    width: 11.9 * 72,
                    height: 5.26 * 72
                }
            });

            // --- Header Row ---
            var headerValues = [
                'Month',
                'Product A',
                'Product B',
                'Product C',
                'Product D',
                'Product E',
                'Product F',
                'Average',
                'Target'
            ];

            for (var columnIndex = 0; columnIndex < table.columnCount; columnIndex++) {
                var headerCell = table.getCell(0, columnIndex);

                headerCell.setDirectCellProperties({
                    anchor: 'ctr'
                });

                var headerTextBody = headerCell.textBody;
                if (!headerTextBody) {
                    continue;
                }

                var headerParagraph = headerTextBody.paragraphs[0] || headerTextBody.addParagraph();

                headerParagraph.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Center;

                var headerTextPart = headerParagraph.addTextPart(headerValues[columnIndex]);

                headerTextPart.font.fontName = 'Arial';
                headerTextPart.font.fontSize = 14;
                headerTextPart.font.bold = true;
            }

            // --- Table Data ---
            var salesData = [
                ['Jan', '20000', '4200', '8000', '12000', '4700', '15000', '9000', '10000'],
                ['Feb', '30000', '12000', '4200', '14000', '12000', '16000', '12000', '15000'],
                ['Mar', '43000', '30000', '15000', '20000', '15000', '11000', '22000', '20000'],
                ['Apr', '35000', '27000', '21000', '25000', '21000', '14000', '23800', '25000'],
                ['May', '40000', '33000', '26000', '30000', '25000', '17000', '28500', '30000'],
                ['Jun', '50000', '41000', '33000', '36000', '33000', '20000', '35500', '35000'],
                ['Jul', '55000', '45000', '39000', '40000', '37000', '22000', '39700', '40000'],
                ['Aug', '60000', '48000', '42000', '45000', '40000', '25000', '43300', '45000'],
                ['Sep', '63000', '52000', '48000', '48000', '44000', '27000', '46700', '50000']
            ];

            // Populate table rows.
            for (var rowIndex = 0; rowIndex < salesData.length; rowIndex++) {
                for (var colIndex = 0; colIndex < table.columnCount; colIndex++) {
                    var dataCell = table.getCell(rowIndex + 1, colIndex);

                    var cellTextBody = dataCell.textBody;
                    if (!cellTextBody) {
                        continue;
                    }

                    var cellParagraph = cellTextBody.paragraphs[0] || cellTextBody.addParagraph();

                    cellParagraph.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Left;

                    var cellTextPart = cellParagraph.addTextPart(salesData[rowIndex][colIndex]);

                    cellTextPart.font.fontName = 'Arial';
                    cellTextPart.font.fontSize = 14;
                }
            }

            // Save & Download
            presentation.save('TablePresentation.pptx');
        } catch (error) {
            console.error('Error generating presentation:', error);
            alert('Failed to generate presentation');
        }
    }

    var button = new ej.buttons.Button();
    button.appendTo('#tableBtn');
    button.element.onclick = function () {
        createAndDownloadTablePresentation();
    };

