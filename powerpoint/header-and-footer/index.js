ej.base.enableRipple(window.ripple)

    var inputTemplateUrl =
        'https://document.syncfusion.com/content/powerpoint-resources/HeaderFooterTemplate.pptx';

    function addHeadersAndFooters() {
        return fetch(inputTemplateUrl, { cache: 'no-cache' })
            .then(function (response) {
                if (!response.ok) {
                    throw new Error('Failed to fetch template: ' + response.status + ' ' + response.statusText);
                }
                return response.arrayBuffer();
            })
            .then(function (buffer) {
                var pptxBytes = new Uint8Array(buffer);
                return ej.pptx.Presentation.open(pptxBytes);
            })
            .then(function (presentation) {
                // Add date-time, footer, and slide number to all slides.
                for (var i = 0; i < presentation.slides.length; i++) {
                    var slide = presentation.slides[i];
                    slide.headersFooters.dateAndTime.visible = true;

                    slide.headersFooters.footer.visible = true;
                    slide.headersFooters.footer.text = 'Footer';

                    slide.headersFooters.slideNumber.visible = true;
                }

                // Add a notes slide to the first slide.
                var notesSlide = presentation.slides[0].addNotesSlide();

                // Add a header to the notes slide.
                notesSlide.headersFooters.header.visible = true;
                notesSlide.headersFooters.header.text = 'Header';

                // Save the presentation.
                return presentation.save('HeaderFooter.pptx');
            })
            .catch(function (error) {
                console.error('Failed to generate the presentation:', error);
            });
    }

    var button = new ej.buttons.Button();
    button.appendTo('#createBtn');
    button.element.onclick = function () {
        addHeadersAndFooters();
    };

