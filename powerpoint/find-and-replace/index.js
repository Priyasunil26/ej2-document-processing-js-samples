ej.base.enableRipple(window.ripple)

    var inputTemplateUrl =
        'https://document.syncfusion.com/content/powerpoint-resources/FindAndReplaceInput.pptx';

    function isFindUsingChanged(element) {
        var selectedValue = element.value;

        var findTextContainer = document.getElementById('findTextContainer');
        var findRegexContainer = document.getElementById('findRegexContainer');
        var matchCase = document.getElementById('matchCase');
        var matchWholeWord = document.getElementById('matchWholeWord');
        var replaceFirst = document.getElementById('replaceFirst');

        if (selectedValue === '1') {
            findTextContainer.style.display = 'none';
            findRegexContainer.style.display = 'block';

            matchCase.checked = false;
            matchWholeWord.checked = false;
            replaceFirst.checked = false;

            matchCase.disabled = true;
            matchWholeWord.disabled = true;
        } else {
            findTextContainer.style.display = 'block';
            findRegexContainer.style.display = 'none';

            matchCase.checked = false;
            matchWholeWord.checked = false;
            replaceFirst.checked = false;

            matchCase.disabled = false;
            matchWholeWord.disabled = false;
        }
    }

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

    function findAndReplace() {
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
                var findUsing = document.getElementById('findUsing').value;
                var replaceFirst = document.getElementById('replaceFirst').checked;

                if (findUsing === '0') {
                    var findText = document.getElementById('findText').value;
                    var replaceText = document.getElementById('replaceText').value;
                    var matchCase = document.getElementById('matchCase').checked;
                    var matchWholeWord = document.getElementById('matchWholeWord').checked;

                    if (replaceFirst) {
                        var textSelection = presentation.find(
                            findText,
                            matchCase,
                            matchWholeWord
                        );

                        if (textSelection) {
                            textSelection.getAsOneTextPart().text = replaceText;
                        }
                    } else {
                        var textSelections = presentation.findAll(
                            findText,
                            matchCase,
                            matchWholeWord
                        );

                        for (var i = 0; i < textSelections.length; i++) {
                            textSelections[i].getAsOneTextPart().text = replaceText;
                        }
                    }
                } else {
                    var regexPattern = document.getElementById('findRegex').value;
                    var replaceTextRegex = document.getElementById('replaceTextRegex').value;
                    var regex = new RegExp(regexPattern, 'g');

                    var regexSelections = presentation.findAll(regex);

                    for (var j = 0; j < regexSelections.length; j++) {
                        regexSelections[j].getAsOneTextPart().text = replaceTextRegex;
                    }
                }

                return presentation.save('FindAndReplace.pptx');
            })
            .catch(function (error) {
                console.error('Failed to find and replace presentation:', error);
            });
    }

    var viewButton = new ej.buttons.Button();
    viewButton.appendTo('#viewTemplate');
    viewButton.element.onclick = function () {
        downloadTemplate(inputTemplateUrl, 'FindAndReplaceInput.pptx');
    };

    var replaceButton = new ej.buttons.Button();
    replaceButton.appendTo('#findAndReplace');
    replaceButton.element.onclick = function () {
        findAndReplace();
    };

    var findUsingElement = document.getElementById('findUsing');
    if (findUsingElement) {
        findUsingElement.onchange = function (e) {
            isFindUsingChanged(e.target);
        };
    }

