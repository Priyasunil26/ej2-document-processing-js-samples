ej.base.enableRipple(window.ripple)

    var IMAGE_URL1 =
        'https://document.syncfusion.com/content/powerpoint-resources/cycleLogo.jpg';

    var IMAGE_URL2 =
        'https://document.syncfusion.com/content/powerpoint-resources/adventure.png';

    /**
     * Fetch the sample image as raw bytes for embedding into the presentation.
     */
    function fetchImageBytes(url) {
        return fetch(url, { cache: 'no-cache' }).then(function (response) {
            if (!response.ok) {
                throw new Error('Failed to load ' + url + ': ' + response.status + ' ' + response.statusText);
            }
            return response.arrayBuffer();
        }).then(function (buffer) {
            return new Uint8Array(buffer);
        });
    }

    var button = new ej.buttons.Button();
    button.appendTo('#imageBtn');
    button.element.onclick = function () {
        fetchImageBytes(IMAGE_URL1).then(function (cycleLogo) {
            return fetchImageBytes(IMAGE_URL2).then(function (adventure) {
                return { cycleLogo: cycleLogo, adventure: adventure };
            });
        }).then(function (images) {
            var cycleLogo = images.cycleLogo;
            var adventure = images.adventure;
            var presentation = ej.pptx.Presentation.create();

            var firstSlide = presentation.slides.add({
                layout: ej.pptx.SlideLayoutType.Blank
            });

            var titleBox = firstSlide.shapes.addTextBox({
                bounds: {
                    x: 55,
                    y: 23,
                    width: 853,
                    height: 72
                }
            });

            var titlePara = titleBox.textBody.addParagraph();
            titlePara.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Center;

            var titleText = titlePara.addTextPart('Adventure Works Cycles');
            titleText.font.fontSize = 36;

            var contentBox = firstSlide.shapes.addTextBox({
                bounds: {
                    x: 66,
                    y: 132,
                    width: 543,
                    height: 350
                }
            });

            var para1 = contentBox.textBody.addParagraph();
            para1.firstLineIndent = -22;
            para1.lineSpacing = {
                type: ej.pptx.TextSpacingType.Points,
                value: 38
            };
            para1.spaceBefore = {
                type: ej.pptx.TextSpacingType.Points,
                value: 10
            };
            para1.addTextPart(
                'Adventure Works Cycles, the fictitious company on which the Adventure Works sample databases are based, is a large, multinational manufacturing company.'
            );

            var para2 = contentBox.textBody.addParagraph();
            para2.firstLineIndent = -22;
            para2.lineSpacing = {
                type: ej.pptx.TextSpacingType.Points,
                value: 38
            };
            para2.spaceBefore = {
                type: ej.pptx.TextSpacingType.Points,
                value: 10
            };
            para2.addTextPart(
                'The company manufactures and sells metal and composite bicycles to North American, European, and Asian commercial markets. While its base operation is located in Bothell, Washington, with 290 employees, several regional sales teams are located throughout their market base.'
            );

            firstSlide.shapes.addPicture({
                data: cycleLogo,
                bounds: {
                    x: 620,
                    y: 246,
                    width: 328,
                    height: 123
                }
            });

            // =====================================================================
            // SLIDE 2
            // =====================================================================
            var secondSlide = presentation.slides.add({
                layout: ej.pptx.SlideLayoutType.Blank
            });

            var titleBox2 = secondSlide.shapes.addTextBox({
                bounds: {
                    x: 62,
                    y: 22,
                    width: 830,
                    height: 66
                }
            });

            var titlePara2 = titleBox2.textBody.addParagraph();
            titlePara2.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Center;

            var titleText2 = titlePara2.addTextPart('About Adventure Works Cycles');
            titleText2.font.fontName = 'Calibri';
            titleText2.font.fontSize = 40;

            secondSlide.shapes.addPicture({
                data: adventure,
                bounds: {
                    x: 172,
                    y: 155,
                    width: 643,
                    height: 256
                }
            });

            presentation.save('CreatePresentation.pptx');
        }).catch(function (error) {
            console.error('Failed to generate the presentation:', error);
        });
    };
