ej.base.enableRipple(window.ripple)

    function fetchBytes(url) {
        return fetch(url, { cache: 'no-cache' })
            .then(function (response) {
                if (!response.ok) {
                    throw new Error('Failed to load ' + url + ': ' + response.status + ' ' + response.statusText);
                }
                return response.arrayBuffer();
            })
            .then(function (buffer) {
                return new Uint8Array(buffer);
            })
            .catch(function (error) {
                console.error('Error fetching image:', error);
                throw error;
            });
    }

    function createAndDownloadImagePresentation() {
        try {
            var imageUrl1 = 'https://document.syncfusion.com/content/powerpoint-resources/intro.png';
            var imageUrl2 = 'https://document.syncfusion.com/content/powerpoint-resources/model.png';

            Promise.all([fetchBytes(imageUrl1), fetchBytes(imageUrl2)])
                .then(function (results) {
                    var imageBytes1 = results[0];
                    var imageBytes2 = results[1];

                    var presentation = ej.pptx.Presentation.create();

                    // ---------- Slide 1: full-bleed image + two centered text boxes ----------
                    var slide1 = presentation.slides.add({layout: ej.pptx.SlideLayoutType.Blank});

                    // Image fully fitted to the slide
                    slide1.shapes.addPicture({
                        data: imageBytes1,
                        name: 'Cover Image',
                        bounds: { x: 0, y: 0, width: 960, height: 540 }
                    });

                    // Heading text box
                    var heading = slide1.shapes.addTextBox({
                        name: 'Title',
                        bounds: { x: 265, y: 191, width: 480, height: 36 }
                    });
                    heading.addText('Adventure Works', {
                        bold: true,
                        fontSize: 40,
                        color: '#ffffff'
                    });

                    var paragraphs = heading.textBody ? heading.textBody.paragraphs : [];
                    if (paragraphs.length > 0) {
                        var paragraph = paragraphs[paragraphs.length - 1];
                        if (paragraph) {
                            paragraph.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Bottom;
                        }
                    }

                    // Subheading text box
                    var subheading = slide1.shapes.addTextBox({
                        name: 'Subtitle',
                        bounds: { x: 265, y: 234, width: 480, height: 60 }
                    });
                    subheading.addText('A brief presentation', {
                        fontSize: 10,
                        color: '#ffffff'
                    });

                    var paragraphs1 = subheading.textBody ? subheading.textBody.paragraphs : [];
                    if (paragraphs1.length > 0) {
                        var paragraph1 = paragraphs1[paragraphs1.length - 1];
                        if (paragraph1) {
                            paragraph1.horizontalAlignment = ej.pptx.HorizontalAlignmentType.Left;
                        }
                    }

                    // ---------- Slide 2: centered image + heading box in top-left ----------
                    var slide2 = presentation.slides.add({layout: ej.pptx.SlideLayoutType.Blank});

                    // Heading text box anchored to the top-left corner
                    var heading2 = slide2.shapes.addTextBox({
                        name: 'Heading',
                        bounds: { x: 40, y: 24, width: 300, height: 50 }
                    });
                    heading2.addText('Our business model', {
                        bold: true,
                        fontSize: 30
                    });

                    // Image centered on the slide
                    var imgW = 700;
                    var imgH = (306 / 1055) * imgW; // ≈ 203

                    slide2.shapes.addPicture({
                        data: imageBytes2,
                        name: 'Center Image',
                        bounds: {
                            x: 130,
                            y: 168.5,
                            width: imgW,
                            height: imgH
                        }
                    });

                    // ---------- Save ----------
                    presentation.save('Image.pptx').then(function () {
                    console.log('Presentation saved successfully');
                }).catch(function (error) {
                    console.error('Error saving presentation:', error);
                    alert('Failed to save presentation');
                });
                })
                .catch(function (error) {
                    console.error('Error creating presentation:', error);
                    alert('Failed to create presentation: ' + error.message);
                });
        } catch (error) {
            console.error('Error generating presentation:', error);
            alert('Failed to generate presentation');
        }
    }

    var button = new ej.buttons.Button();
    button.appendTo('#imageBtn');
    button.element.onclick = function () {
        createAndDownloadImagePresentation();
    };

