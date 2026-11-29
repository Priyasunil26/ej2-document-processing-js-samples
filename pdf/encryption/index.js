ej.base.enableRipple(window.ripple)

    /* --------------------------------------------------
       Button and Input Initialization
    -------------------------------------------------- */
    // Initialize button
    var encryptBtn = new ej.buttons.Button();
    encryptBtn.appendTo('#encryptPdfBtn');

    // Set default values for password inputs
    var userPasswordEl = document.getElementById('userPassword');
    var ownerPasswordEl = document.getElementById('ownerPassword');

    if (userPasswordEl) {
        userPasswordEl.value = 'password';
    }
    if (ownerPasswordEl) {
        ownerPasswordEl.value = 'syncfusion';
    }

    // Click handler for encrypt button
    encryptBtn.element.onclick = function () {
        encryptPdf();
    };

    /* --------------------------------------------------
       Helper Functions
    -------------------------------------------------- */
    // Returns selected radio button value by name
    function getSelectedRadio(name) {
        var el = document.querySelector('input[name="' + name + '"]:checked');
        return el ? el.value : null;
    }

    // Fetches a remote resource and returns it as Uint8Array
    function readFromPdfResources(fileName) {
        return fetch(fileName)
            .then(function (response) {
                if (!response.ok) {
                    throw new Error('Failed to fetch ' + fileName + ': ' + response.status + ' ' + response.statusText);
                }
                return response.arrayBuffer();
            })
            .then(function (buffer) {
                return new Uint8Array(buffer);
            });
    }

    // Maps encryption type string to Syncfusion PdfEncryptionType enum
    function mapEncryptionType(encryptionType) {
        switch (encryptionType) {
            case '40_RC4':
                return ej.pdf.PdfEncryptionType.rc4Bit40;
            case '128_RC4':
                return ej.pdf.PdfEncryptionType.rc4Bit128;
            case '128_AES':
                return ej.pdf.PdfEncryptionType.aesBit128;
            case '256_AES':
                return ej.pdf.PdfEncryptionType.aesBit256Rev5;
            case '256_AES_Revision_6':
                return ej.pdf.PdfEncryptionType.aesBit256Rev6;
            default:
                return ej.pdf.PdfEncryptionType.aesBit128;
        }
    }

    // Extracts key size from encryption type string
    function extractKeySize(encryptionType) {
        if (!encryptionType) return '';
        var match = encryptionType.match(/(\d+)/);
        return match ? match[1] : '';
    }

    // Extracts algorithm from encryption type string
    function extractAlgorithm(encryptionType) {
        if (!encryptionType) return '';
        if (encryptionType.indexOf('RC4') !== -1) {
            return 'RC4';
        } else if (encryptionType.indexOf('AES') !== -1) {
            return 'AES';
        }
        return '';
    }

    // Ensures validation/notification message container exists
    function ensureNoteHost() {
        var host = document.getElementById('noteMessage');
        if (!host) {
            host = document.createElement('div');
            host.id = 'noteMessage';
            host.style.display = 'none';
            host.style.position = 'fixed';
            host.style.top = '20px';
            host.style.right = '20px';
            host.style.backgroundColor = '#4caf50';
            host.style.color = 'white';
            host.style.padding = '16px';
            host.style.borderRadius = '4px';
            host.style.zIndex = '10000';
            host.style.maxWidth = '300px';
            document.body.appendChild(host);
        }
        return host;
    }

    // Displays success or notification message
    function showNote(msg) {
        var note = ensureNoteHost();
        note.textContent = msg;
        note.style.display = 'block';
        try {
            setTimeout(function () { hideNote(); }, 5000);
        } catch (e) {
            // ignore timeout errors
        }
    }

    // Hides notification message
    function hideNote() {
        var note = document.getElementById('noteMessage');
        if (note) {
            note.style.display = 'none';
        }
    }

    /* --------------------------------------------------
       Main Encryption Function
    -------------------------------------------------- */
    function encryptPdf() {
        var encryptionType = getSelectedRadio('encryptionType');
        var userPassword = (document.getElementById('userPassword') || {}).value || 'password';
        var ownerPassword = (document.getElementById('ownerPassword') || {}).value || 'syncfusion';

        // Create PDF document
        var pdf = new ej.pdf.PdfDocument();
        var settings = new ej.pdf.PdfPageSettings({ margins: new ej.pdf.PdfMargins(0) });
        var page = pdf.addPage(settings);
        var graphics = page.graphics;

        // Set up fonts and brushes
        var black = new ej.pdf.PdfBrush({ r: 0, g: 0, b: 0 });
        var font = pdf.embedFont(ej.pdf.PdfFontFamily.timesRoman, 14, ej.pdf.PdfFontStyle.bold);
        var smallFont = pdf.embedFont(ej.pdf.PdfFontFamily.timesRoman, 11, ej.pdf.PdfFontStyle.bold);

        // Map encryption type to PdfEncryptionType enum
        var encType = mapEncryptionType(encryptionType);

        // Set security with setSecurity method
        pdf.setSecurity({
            userPassword: userPassword,
            ownerPassword: ownerPassword,
            encryptionType: encType
        });

        // Extract key size and algorithm from encryption type
        var keySize = extractKeySize(encryptionType);
        var algorithm = extractAlgorithm(encryptionType);

        // Create content text
        var text = 'Security options:\n\n' +
            'KeySize: ' + keySize + '\n\n' +
            'Encryption Algorithm: ' + algorithm + '\n\n' +
            'Owner Password: ' + ownerPassword + '\n\n' +
            'Permissions: Print, FullQualityPrint\n\n' +
            'User Password: ' + userPassword;

        // Draw text on page
        graphics.drawString('Document is Encrypted with following settings', font, { x: 10, y: 20, width: 500, height: 100 }, black);
        graphics.drawString(text, smallFont, { x: 40, y: 80, width: 500, height: 400 }, black);

        // Save and download PDF
        pdf.save('Secure.pdf');
        pdf.destroy();

        showNote('PDF encrypted and downloaded successfully!');
    }

    // Expose function for external access
    this.encryptPdf = encryptPdf;

