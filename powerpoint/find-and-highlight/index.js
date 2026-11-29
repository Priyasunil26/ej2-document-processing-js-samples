ej.base.enableRipple(window.ripple)

    var inputTemplateUrl =
        'https://document.syncfusion.com/content/powerpoint-resources/FindAndHighlightInput.pptx';

    function downloadTemplate(url, fileName) {
        fetch(url, { cache: 'no-cache' })
            .then(function (res) {
                if (!res.ok) {
                    throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText);
                }
                return res.blob();
            })
            .then(function (blob) {
                var objectUrl = URL.createObjectURL(blob);
                var a = document.createElement('a');
                a.href = objectUrl;
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(objectUrl);
            })
            .catch(function (err) {
                console.error('View Template failed:', err);
            });
    }

    function findAndHighlight() {
        var searchText = document.getElementById('searchText').value;
        var matchCase = document.getElementById('matchCase').checked;
        var matchWholeWord = document.getElementById('matchWholeWord').checked;
        var highlightFirst = document.getElementById('highlightFirst').checked;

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
                if (highlightFirst) {
                    var textSelection = presentation.find(
                        searchText,
                        matchCase,
                        matchWholeWord
                    );

                    if (textSelection) {
                        var textPart = textSelection.getAsOneTextPart();
                        textPart.font.highlightColor = '#FBF719';
                    }
                } else {
                    var textSelections = presentation.findAll(
                        searchText,
                        matchCase,
                        matchWholeWord
                    );

                    for (var i = 0; i < textSelections.length; i++) {
                        var part = textSelections[i].getAsOneTextPart();
                        part.font.highlightColor = '#FBF719';
                    }
                }

                return presentation.save('FindAndHighlight.pptx');
            })
            .catch(function (error) {
                console.error('Failed to find and highlight presentation:', error);
            });
    }

    var viewButton = new ej.buttons.Button();
    viewButton.appendTo('#viewTemplate');
    viewButton.element.onclick = function () {
        downloadTemplate(inputTemplateUrl, 'FindAndHighlightInput.pptx');
    };

    var highlightButton = new ej.buttons.Button();
    highlightButton.appendTo('#findAndHighlight');
    highlightButton.element.onclick = function () {
        findAndHighlight();
    };

