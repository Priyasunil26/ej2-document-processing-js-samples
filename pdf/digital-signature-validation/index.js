ej.base.enableRipple(window.ripple)

    /* --------------------------------------------------
       Button Initialization
    -------------------------------------------------- */
    // Button to validate digital signature
    var validateBtn = new ej.buttons.Button();
    validateBtn.appendTo('#validateBtn');

    // Click handler for validating signature
    validateBtn.element.onclick = function () {
        validateSignature();
    };

    /* --------------------------------------------------
       Helper Functions
    -------------------------------------------------- */
    // Loads certificate data from file path
    function loadCertificateData(certPath) {
        return fetch(certPath)
            .then(function (response) {
                if (!response.ok) {
                    throw new Error('HTTP error! status: ' + response.status);
                }
                return response.arrayBuffer();
            })
            .then(function (arrayBuffer) {
                return new Uint8Array(arrayBuffer);
            })
            .catch(function (error) {
                throw new Error('Failed to load certificate: ' + certPath + ' - ' + error.message);
            });
    }

    // Loads PDF document from file path
    function loadPdfDocument(pdfPath) {
        return fetch(pdfPath)
            .then(function (response) {
                if (!response.ok) {
                    throw new Error('HTTP error! status: ' + response.status);
                }
                return response.arrayBuffer();
            })
            .then(function (arrayBuffer) {
                var uint8Array = new Uint8Array(arrayBuffer);
                return new ej.pdf.PdfDocument(uint8Array);
            })
            .catch(function (error) {
                throw new Error('Failed to load PDF: ' + pdfPath + ' - ' + error.message);
            });
    }

    // Formats date as .NET default: M/d/yyyy h:mm:ss tt (e.g. "2/3/2021 12:34:41 PM")
    function formatDate(d) {
        if (!d || !(d instanceof Date) || isNaN(d.getTime())) {
            return 'undefined';
        }
        var month = d.getUTCMonth() + 1;
        var day = d.getUTCDate();
        var year = d.getUTCFullYear();
        var hours = d.getUTCHours();
        var minutes = d.getUTCMinutes() < 10 ? '0' + d.getUTCMinutes() : d.getUTCMinutes().toString();
        var seconds = d.getUTCSeconds() < 10 ? '0' + d.getUTCSeconds() : d.getUTCSeconds().toString();
        var ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12 || 12;
        return month + '/' + day + '/' + year + ' ' + hours + ':' + minutes + ':' + seconds + ' ' + ampm;
    }

    // Displays error message
    function showError(msg) {
        var errorDiv = document.getElementById('errorMsg');
        if (errorDiv) {
            errorDiv.textContent = msg;
        }
    }

    // Clears error message
    function clearError() {
        var errorDiv = document.getElementById('errorMsg');
        if (errorDiv) {
            errorDiv.textContent = '';
        }
    }

    /* --------------------------------------------------
       Main Validation Function
    -------------------------------------------------- */
    function validateSignature() {
        var resultTextArea = document.getElementById('resultTextArea');
        var validateBtn = document.getElementById('validateBtn');

        // Clear previous results
        if (resultTextArea) {
            resultTextArea.value = '';
        }
        clearError();
        validateBtn.disabled = true;

        // Enum-to-string maps
        var statusNames = { 0: 'Invalid', 1: 'Valid', 2: 'Unknown' };
        var digestNames = { 0: 'SHA1', 1: 'SHA256', 2: 'SHA384', 3: 'SHA512', 4: 'RIPEMD160' };
        var revocNames = { 0: 'None', 1: 'Good', 2: 'Unknown', 3: 'Revoked' };

        // Load the signed PDF document and certificates
        Promise.all([
            loadPdfDocument('https://document.syncfusion.com/content/pdf-resources/digital-signature.pdf'),
            loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Root.cer'),
            loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Intermediate0.cer'),
            loadCertificateData('https://document.syncfusion.com/content/pdf-resources/Intermediate1.cer')
        ])
            .then(function (results) {
                var loaded = results[0];
                var rootBytes = results[1];
                var int0Bytes = results[2];
                var int1Bytes = results[3];

                // Retrieve the first signature field
                var signature = loaded.form.fieldAt(0);

                // Validate the signature using the trusted certificate collection
                var result = signature.validateSignature({
                    trustedCertificates: [rootBytes, int0Bytes, int1Bytes],
                    revocationValidationType: ej.pdf.RevocationType.ocspAndCrl
                });

                // Build output matching .NET StringBuilder pattern
                var output = '';
                output += 'Signature is ' + (statusNames[result.signatureStatus] || result.signatureStatus) + '\n';
                output += '----------Validation Summary----------\n';
                if (result.isDocumentModified) {
                    output += 'The document has been altered or corrupted since the signature was applied.\n';
                } else {
                    output += 'The document has not been modified since the signature was applied.\n';
                }

                // Signature certificate details — use the leaf signer cert from signerCertificates
                var leafCert = null;
                if (result.signerCertificates &&
                    result.signerCertificates.length > 0) {
                    leafCert = result.signerCertificates[0].certificate;
                }
                if (leafCert) {
                    output += 'Digitally signed by ' + leafCert.issuerSimpleName + '\n';
                    output += 'Valid From : ' + formatDate(leafCert.validFrom) + '\n';
                    output += 'Valid To : ' + formatDate(leafCert.validTo) + '\n';
                }
                output += 'Signature Algorithm : ' + result.signatureAlgorithm + '\n';
                output += 'Hash Algorithm : ' + (digestNames[result.digestAlgorithm] || result.digestAlgorithm) + '\n';

                // Revocation details
                var ocspStatus = result.revocationResult ? result.revocationResult.ocspRevocationStatus : 0;
                output += 'OCSP revocation status : ' + (revocNames[ocspStatus] || ocspStatus) + '\n';
                output += '\n--------Revocation Information---------\n\n';

                // Iterate signerCertificates for OCSP/CRL details
                if (result.signerCertificates) {
                    for (var i = 0; i < result.signerCertificates.length; i++) {
                        var signerCertificate = result.signerCertificates[i];
                        if (signerCertificate.ocspCertificate) {
                            output += '------------OCSP Certificate-------------\n\n';
                            for (var j = 0; j < signerCertificate.ocspCertificate.certificates.length; j++) {
                                var item = signerCertificate.ocspCertificate.certificates[j];
                                output += 'The OCSP Response was signed by ' + item.subject + '\n';
                            }
                            output += 'Is Embedded: ' + signerCertificate.ocspCertificate.isEmbedded + '\n';
                            output += 'ValidFrom: ' + formatDate(signerCertificate.ocspCertificate.validFrom) + '\n';
                            output += 'ValidTo: ' + formatDate(signerCertificate.ocspCertificate.validTo) + '\n\n';
                            continue;
                        }
                        if (signerCertificate.crlCertificate) {
                            output += '------------CRL Certificate--------------\n\n';
                            for (var k = 0; k < signerCertificate.crlCertificate.certificates.length; k++) {
                                var crlItem = signerCertificate.crlCertificate.certificates[k];
                                output += 'The CRL was signed by ' + crlItem.subject + '\n';
                            }
                            output += 'Is Embedded: ' + signerCertificate.crlCertificate.isEmbedded + '\n';
                            output += 'ValidFrom: ' + formatDate(signerCertificate.crlCertificate.validFrom) + '\n';
                            output += 'ValidTo: ' + formatDate(signerCertificate.crlCertificate.validTo) + '\n';
                            break;
                        }
                    }
                }

                // Display results in textarea
                if (resultTextArea) {
                    resultTextArea.value = output;
                }

                validateBtn.disabled = false;
            })
            .catch(function (error) {
                showError(error.message || 'Error while validating digital signature.');
                validateBtn.disabled = false;
            });
    }

    // Expose function for external access
    this.validateSignature = validateSignature;
