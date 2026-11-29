ej.base.enableRipple(window.ripple)

    /* --------------------------------------------------
       Constants and Variables
    -------------------------------------------------- */
    var DEFAULT_PDF_URL = 'https://cdn.syncfusion.com/content/pdf-resources/pdf-succinctly.pdf';
    var DEFAULT_FILENAME = 'PDF Succinctly.pdf';

    var selectedFile = null;
    var currentPdfUrl = DEFAULT_PDF_URL;

    /* --------------------------------------------------
       DOM Element References
    -------------------------------------------------- */
    var fileInput = document.getElementById('fileInput');
    var searchTextInput = document.getElementById('searchText');
    var resultTextarea = document.getElementById('resultTextarea');
    var errorMessage = document.getElementById('errorMessage');
    var successMessage = document.getElementById('successMessage');
    var filenameDisplay = document.getElementById('filenameDisplay');
    var matchCaseCheckbox = document.getElementById('matchCaseCheckbox');
    var wholeWordCheckbox = document.getElementById('wholeWordCheckbox');

    /* --------------------------------------------------
       Button Initialization
    -------------------------------------------------- */
    var findTextButton = new ej.buttons.Button();
    findTextButton.appendTo('#findBtn');

    /* --------------------------------------------------
       Event Handlers
    -------------------------------------------------- */
    // File input change handler
    if (fileInput) {
        fileInput.addEventListener('change', function () {
            var file = fileInput.files && fileInput.files[0];
            if (file) {
                selectedFile = file;
                filenameDisplay.textContent = file.name;
                clearMessages();
            }
        });
    }

    // Find text button click handler
    findTextButton.element.onclick = function () {
        findText();
    };

    /* --------------------------------------------------
       Helper Functions
    -------------------------------------------------- */
    // Reads file as bytes using FileReader
    function readFileAsBytes(file) {
        return new Promise(function (resolve, reject) {
            var reader = new FileReader();
            reader.onload = function () {
                if (reader.result instanceof ArrayBuffer) {
                    resolve(new Uint8Array(reader.result));
                } else {
                    reject(new Error('Failed to read file'));
                }
            };
            reader.onerror = function () {
                reject(new Error('File reading error'));
            };
            reader.readAsArrayBuffer(file);
        });
    }

    // Fetches PDF from URL and returns as Uint8Array
    function readFromPdfResources(url) {
        return fetch(url)
            .then(function (response) {
                if (!response.ok) {
                    throw new Error('Failed to fetch PDF: ' + response.status + ' ' + response.statusText);
                }
                return response.arrayBuffer();
            })
            .then(function (buffer) {
                return new Uint8Array(buffer);
            });
    }

    // Shows error message
    function showError(message) {
        if (errorMessage) {
            errorMessage.textContent = message;
            errorMessage.style.display = 'block';
        }
        if (successMessage) {
            successMessage.style.display = 'none';
        }
    }

    // Shows success message
    function showSuccess(message) {
        if (successMessage) {
            successMessage.textContent = message;
            successMessage.style.display = 'block';
        }
        if (errorMessage) {
            errorMessage.style.display = 'none';
        }
    }

    // Clears all messages
    function clearMessages() {
        if (errorMessage) {
            errorMessage.style.display = 'none';
            errorMessage.textContent = '';
        }
        if (successMessage) {
            successMessage.style.display = 'none';
            successMessage.textContent = '';
        }
    }

    /* --------------------------------------------------
       Main Find Text Function
    -------------------------------------------------- */
    function findText() {
        var searchText = searchTextInput.value.trim();

        if (!searchText) {
            showError('Please enter text to search.');
            return;
        }

        clearMessages();
        if (resultTextarea) {
            resultTextarea.value = '';
        }

        // Determine which PDF to use
        var pdfLoadPromise;
        if (selectedFile) {
            pdfLoadPromise = readFileAsBytes(selectedFile);
        } else {
            pdfLoadPromise = readFromPdfResources(currentPdfUrl);
        }

        pdfLoadPromise
            .then(function (pdfBytes) {
                // Create PDF document instance
                var pdf = new ej.pdf.PdfDocument(pdfBytes);

                // Use PdfDataExtractor to find text with options
                var extractor = new ej.pdfdataextract.PdfDataExtractor(pdf);
                var options = {
                    caseSensitive: matchCaseCheckbox.checked,
                    wholeWord: wholeWordCheckbox.checked
                };
                var results = extractor.findTextSync(searchText, options);

                var occurrences = [];
                var totalMatches = 0;

                results.searchResults.forEach(function (boundsCollection, pageNumber) {
                    boundsCollection.forEach(function (rectangle) {
                        occurrences.push({
                            pageNumber: pageNumber,
                            x: rectangle.x,
                            y: rectangle.y,
                            width: rectangle.width,
                            height: rectangle.height
                        });
                        totalMatches++;
                    });
                });

                pdf.destroy();

                // Display results
                if (totalMatches > 0) {
                    var resultText = 'The text "' + searchText + '" appears ' + totalMatches + ' times in this document\n';

                    for (var j = 0; j < occurrences.length; j++) {
                        var occurrence = occurrences[j];
                        resultText += 'Occurrence ' + (j + 1) + ' is on page ' + occurrence.pageNumber + ' with the following coordinates: ';
                        resultText += 'X:' + occurrence.x + '; Y:' + occurrence.y + '; Width:' + occurrence.width + '; Height:' + occurrence.height + '\n';
                    }

                    if (resultTextarea) {
                        resultTextarea.value = resultText;
                    }
                    showSuccess('Search complete. Found ' + totalMatches + ' match(es).');
                } else {
                    if (resultTextarea) {
                        resultTextarea.value = 'No matches found for "' + searchText + '" in the PDF.';
                    }
                    showError('Search complete. No matches found.');
                }
            })
            .catch(function (error) {
                showError(error.message || 'Error while finding text in PDF.');
            });
    }

    // Expose function for external access
    this.findText = findText;

