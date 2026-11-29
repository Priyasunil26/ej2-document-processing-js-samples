ej.base.enableRipple(window.ripple)

    var IMAGE_URL1 = 'https://document.syncfusion.com/content/powerpoint-resources/cycleLogo.jpg';

    /**
     * Fetch the sample image as raw bytes for embedding into the presentation.
     */
    function fetchBytes(url) {
        return fetch(url, { cache: 'no-cache' }).then(function (response) {
            if (!response.ok) {
                throw new Error('Failed to load ' + url + ': ' + response.status + ' ' + response.statusText);
            }
            return response.arrayBuffer();
        }).then(function (buffer) {
            return new Uint8Array(buffer);
        });
    }

    function createAndDownloadSlidePresentation() {
        var PT = 72;       // 1 inch = 72 points
        var SLIDE_W = 960; // 13.33" widescreen
        var SLIDE_H = 540; // 7.5"

        // Create a presentation instance.
        var presentation = ej.pptx.Presentation.create();

        // =====================================================================
        // SLIDE 1: Title Only layout — centered title
        // =====================================================================
        var slide1 = presentation.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });

        var titleW = 10.32 * PT;
        var titleH = 2 * PT;

        var titleBox = slide1.shapes.addTextBox({
            bounds: {
                x: (SLIDE_W - titleW) / 2,
                y: (SLIDE_H - titleH) / 2,
                width: titleW,
                height: titleH
            },
            name: 'Title 1'
        });

        var titlePara = titleBox.textBody.addParagraph();
        if (titlePara) {
            titlePara.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Center;
            var titleRun = titlePara.addTextPart('ESSENTIAL PRESENTATION');
            titleRun.font.fontName = 'HelveticaNeue LT 65 Medium';
            titleRun.font.fontSize = 48;
            titleRun.font.bold = true;
        }

        // =====================================================================
        // SLIDE 2: Section Header layout — heading + lorem paragraphs
        // =====================================================================
        var slide2 = presentation.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });

        var headingBox = slide2.shapes.addTextBox({
            bounds: {
                x: 0.77 * PT,
                y: 0.32 * PT,
                width: 7.96 * PT,
                height: 0.99 * PT
            },
            name: 'Heading'
        });
        var headingRun = headingBox.textBody.addParagraph().addTextPart('Slide with simple text');
        if (headingRun) {
            headingRun.font.fontName = 'Helvetica CE 35 Thin';
            headingRun.font.fontSize = 40;
        }

        var LOREM = [
            'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, mi ut et class porta, massa ligula magna enim, aliquam orci vestibulum tempus.',
            'Turpis facilisis vitae consequat, cum a a, turpis dui consequat massa in dolor per, felis non amet.',
            'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.',
            'Vestibulum duis integer diam mi libero felis, sollicitudin id dictum etiam blandit lacus, ac condimentum magna dictumst interdum et,',
            'nam commodo mi habitasse enim fringilla nunc, amet aliquam sapien per tortor luctus. Conubia voluptates at nunc, congue lectus, malesuada nulla.',
            '',
            'Rutrum quo morbi, feugiat sed mi turpis, ac cursus integer ornare dolor. Purus dui in et tincidunt, sed eros pede adipiscing tellus, est suscipit nulla,',
            'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.',
            'arcu nec fringilla vel aliquam, mollis lorem rerum hac vestibulum ante nullam. Volutpat a lectus, lorem pulvinar quis. Lobortis vehicula in imperdiet orci urna.'
        ];

        var bodyBox = slide2.shapes.addTextBox({
            bounds: {
                x: 1.21 * PT,
                y: 1.66 * PT,
                width: 10.08 * PT,
                height: 5.13 * PT
            },
            name: 'Content'
        });
        if (bodyBox.textBody) {
            for (var i = 0; i < LOREM.length; i++) {
                var para = bodyBox.textBody.addParagraph();
                para.lineSpacing = { type: ej.pptx.TextSpacingType.Points, value: 21 };
                para.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Left;
                var run = para.addTextPart(LOREM[i]);
                run.font.fontName = 'Calibri (Body)';
                run.font.fontSize = 15;
            }
        }

        // =====================================================================
        // SLIDE 3: Two Content layout — image with caption text
        // =====================================================================
        var slide3 = presentation.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });

        var titleBox3 = slide3.shapes.addTextBox({
            bounds: {
                x: 0.77 * PT,
                y: 0.32 * PT,
                width: 7.96 * PT,
                height: 0.99 * PT
            },
            name: 'Title'
        });
        var titleRun3 = titleBox3.textBody.addParagraph().addTextPart('Slide with Image');
        if (titleRun3) {
            titleRun3.font.fontName = 'Helvetica CE 35 Thin';
            titleRun3.font.fontSize = 40;
        }

        var CAPTION = [
            'Lorem ipsum dolor sit amet, lacus amet amet ultricies. Quisque mi venenatis morbi libero, orci dis, mi ut et class porta, massa ligula magna enim, aliquam orci vestibulum tempus.',
            'Turpis facilisis vitae consequat, cum a a, turpis dui consequat massa in dolor per, felis non amet.',
            'Auctor eleifend in omnis elit vestibulum, donec non elementum tellus est mauris, id aliquam, at lacus, arcu pretium proin lacus dolor et. Eu tortor, vel ultrices amet dignissim mauris vehicula.'
        ];

        var captionBox = slide3.shapes.addTextBox({
            bounds: {
                x: 8.03 * PT,
                y: 1.96 * PT,
                width: 4.39 * PT,
                height: 4.53 * PT
            },
            name: 'Caption'
        });
        if (captionBox.textBody) {
            for (var j = 0; j < CAPTION.length; j++) {
                var captionPara = captionBox.textBody.addParagraph();
                captionPara.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Left;
                var captionRun = captionPara.addTextPart(CAPTION[j]);
                captionRun.font.fontName = 'Helvetica CE 35 Thin';
                captionRun.font.fontSize = 16;
            }
        }

        // Fetch and add the picture.
        return fetchBytes(IMAGE_URL1).then(function (cycleLogo) {
            slide3.shapes.addPicture({
                data: cycleLogo,
                name: 'TabletPicture',
                bounds: {
                    x: 1.3 * PT,
                    y: 2.13 * PT,
                    width: 4.9 * PT,
                    height: 3.24 * PT
                }
            });

            // =====================================================================
            // SLIDE 4: Two Content layout — table with header + data rows
            // =====================================================================
            var slide4 = presentation.slides.add({ layout: ej.pptx.SlideLayoutType.Blank });

            var titleBox4 = slide4.shapes.addTextBox({
                bounds: {
                    x: 0.77 * PT,
                    y: 0.32 * PT,
                    width: 7.96 * PT,
                    height: 0.99 * PT
                },
                name: 'Title'
            });
            var titleRun4 = titleBox4.textBody.addParagraph().addTextPart('Slide with Table');
            if (titleRun4) {
                titleRun4.font.fontName = 'Helvetica CE 35 Thin';
                titleRun4.font.fontSize = 40;
            }

            // Add a 6x6 table
            var rowHeights = [0.85, 0.42, 0.85, 0.85, 0.85, 0.85];
            var mappedHeights = [];
            for (var k = 0; k < rowHeights.length; k++) {
                mappedHeights.push(rowHeights[k] * PT);
            }

            var table = slide4.shapes.addTable({
                rows: 6,
                columns: 6,
                bounds: {
                    x: 0.81 * PT,
                    y: 1.54 * PT,
                    width: 11.43 * PT,
                    height: 3.8 * PT
                },
                title: 'Table 1',
                rowHeights: mappedHeights
            });

            var TABLE_DATA = [
                ['1', 'New Orleans Cajun Delights', 'Shelley Burke', 'P.O. Box 78934', 'New Orleans', 'USA'],
                ['2', "Cooperativa de Quesos 'Las Cabras", 'Antonio del Valle Saavedra', 'Calle del Rosal 4', 'Oviedo', 'Spain'],
                ['3', 'Mayumi', 'Mayumi Ohno', '92 Setsuko Chuo-ku', 'Osaka', 'Japan'],
                ['4', 'Pavlova, Ltd.', 'Ian Devling', '74 Rose St. Moonie Ponds', 'Melbourne', 'Australia'],
                ['5', 'Specialty Biscuits, Ltd.', 'Peter Wilson', "29 King's Way", 'Manchester', 'UK']
            ];
            var HEADER = ['ID', 'Company Name', 'Contact Name', 'Address', 'City', 'Country'];

            var put = function (row, col, text, bold) {
                var cell = table.getCell(row, col);
                cell.setDirectCellProperties({ anchor: 'ctr' }); // vertical center
                var cellBody = cell.textBody;
                if (cellBody) {
                    var cellPara = cellBody.paragraphs.length > 0 ? cellBody.paragraphs[0] : cellBody.addParagraph();
                    cellPara.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Center;
                    var cellRun = cellPara.addTextPart(text);
                    cellRun.font.bold = bold === true;
                }
            };

            // Add header row
            for (var c = 0; c < 6; c++) {
                put(0, c, HEADER[c], true); // bold header row
            }

            // Add data rows
            for (var r = 0; r < 5; r++) {
                for (var col = 0; col < 6; col++) {
                    put(r + 1, col, TABLE_DATA[r][col]); // data rows
                }
            }

            // Save and download
            presentation.save('Slide.pptx');
        });
    }

    var button = new ej.buttons.Button();
    button.appendTo('#slideBtn');
    button.element.onclick = function () {
        button.disabled = true;

        try {
            createAndDownloadSlidePresentation()
                .catch(function (error) {
                    console.error('Failed to generate the presentation:', error);
                    alert('Error generating presentation. Check console for details.');
                })
                .then(function () {
                    button.disabled = false;
                });
        } catch (error) {
            console.error('Error:', error);
            alert('Error: ' + error.message);
            button.disabled = false;
        }
    };

