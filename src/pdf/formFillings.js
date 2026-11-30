/* jshint esversion: 11 */
// Remote template PDF that contains the form fields to fill.
var templateUrl = 'https://cdn.syncfusion.com/content/pdf-resources/form-filling-document.pdf';
// State options defined by the template's combo box field.
var stateOptions = ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Jersey', 'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'South Carolina', 'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'];

this.default = function () {
    var viewBusy = false;
    var fillBusy = false;

    // Create the input controls with default values.
    var nameTextBox = new ej.inputs.TextBox({ value: 'John Milton', placeholder: 'Enter your name', width: '100%' });
    nameTextBox.appendTo('#name');
    var emailTextBox = new ej.inputs.TextBox({ value: 'john.milton@example.com', placeholder: 'Enter your email', width: '100%' });
    emailTextBox.appendTo('#email');
    var genderDropDown = new ej.dropdowns.DropDownList({ dataSource: ['Male', 'Female', 'Other'], value: 'Male', width: '100%' });
    genderDropDown.appendTo('#gender');
    var stateDropDown = new ej.dropdowns.DropDownList({ dataSource: ['Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California'], value: 'Alabama', width: '100%' });
    stateDropDown.appendTo('#state');
    var dobPicker = new ej.calendars.DatePicker({ value: new Date(2012, 11, 5), format: 'yyyy-MM-dd', width: '100%' });
    dobPicker.appendTo('#dob');
    var barcodeDropDown = new ej.dropdowns.DropDownList({ dataSource: ['PDF417', 'QR', 'DataMatrix'], value: 'QR', width: '100%' });
    barcodeDropDown.appendTo('#barcodeSymbology');
    var newsletterCheckBox = new ej.buttons.CheckBox({});
    newsletterCheckBox.appendTo('#newsletter');

    // Create the action buttons.
    var viewButton = new ej.buttons.Button({});
    viewButton.appendTo('#btnViewTemplate');
    var fillButton = new ej.buttons.Button({});
    fillButton.appendTo('#btnFillForm');
    var flattenButton = new ej.buttons.Button({});
    flattenButton.appendTo('#btnFillFlatten');
    viewButton.element.onclick = function () {
        viewPdf();
    };
    fillButton.element.onclick = function () {
        fillPdf('fill');
    };
    flattenButton.element.onclick = function () {
        fillPdf('flatten');
    };

    // Downloads the template PDF, fills its form fields and adds both barcodes.
    async function fillPdf(mode) {
        if (fillBusy) {
            return;
        }
        fillBusy = true;
        setButtonsDisabled(true);
        const pdfBytes = await fetchAsUint8Array(templateUrl);
        const values = getFormValues();
        const applicationId = createApplicationId();
        const pdfDocument = new ej.pdf.PdfDocument(pdfBytes);
        const form = pdfDocument.form;
        fillTemplateFields(form, values);
        addApplicationTrackingSection(pdfDocument, form, applicationId, values.barcodeSymbology);
        // Draw the form-data barcode directly on the PDF page before flattening.
        addFormDataBarcode(pdfDocument, form, values);
        if (mode === 'flatten') {
            pdfDocument.flatten = true;
        }
        pdfDocument.save(mode === 'flatten' ? 'FormFillFlatten.pdf' : 'FormFillings.pdf');
        pdfDocument.destroy();
        fillBusy = false;
        setButtonsDisabled(false);
    }

    // Writes the input values into the template form fields by name.
    function fillTemplateFields(form, values) {
        const nameField = findByName(form, 'name');
        if (nameField) {
            nameField.text = values.name;
            nameField.setAppearance(true);
        }
        const genderField = findByName(form, 'gender');
        if (genderField) {
            if (values.gender === 'Male') {
                genderField.selectedIndex = 0;
            } else if (values.gender === 'Female') {
                genderField.selectedIndex = 1;
            } else {
                genderField.selectedIndex = 2;
            }
            genderField.setAppearance(true);
        }
        const dobField = findByName(form, 'dob');
        if (dobField) {
            dobField.text = values.dob;
            dobField.setAppearance(true);
        }
        const emailField = findByName(form, 'email');
        if (emailField) {
            emailField.text = values.email;
            emailField.setAppearance(true);
        }
        const stateField = findByName(form, 'state');
        if (stateField) {
            selectComboBoxValue(stateField, values.state);
            stateField.setAppearance(true);
        }
        const newsletterField = findByName(form, 'newsletter');
        if (newsletterField) {
            newsletterField.checked = values.newsletter;
            newsletterField.setAppearance(true);
        }
    }

    // Adds the application ID text field and its independent square barcode.
    function addApplicationTrackingSection(pdfDocument, form, applicationId, symbologyName) {
        const page = pdfDocument.getPage(0);
        const graphics = page.graphics;
        const labelX = 425;
        const valueX = 500;
        const applicationIdY = 268;
        const barcodeY = 295;
        const labelFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 9, ej.pdf.PdfFontStyle.bold);
        const valueFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 9, ej.pdf.PdfFontStyle.bold);
        const textBrush = new ej.pdf.PdfBrush({ r: 0, g: 0, b: 0 });
        graphics.drawString('Application ID :', labelFont, { x: labelX, y: applicationIdY, width: 80, height: 20 }, textBrush);

        // The application ID field is always flattened into page content.
        const applicationIdField = new ej.pdf.PdfTextBoxField(page, 'ApplicationId', {
            x: valueX,
            y: applicationIdY - 4,
            width: 50,
            height: 20
        });
        applicationIdField.text = applicationId;
        applicationIdField.font = valueFont;
        applicationIdField.border.width = 0;
        applicationIdField.readOnly = true;
        applicationIdField.setAppearance(true);
        applicationIdField.flatten = true;
        form.add(applicationIdField);

        // Keep the Application ID barcode square for every selected symbology.
        const barcodeSettings = getBarcodeSettings(symbologyName, 440, 280);
        const barcodeField = new ej.pdf.PdfBarcodeField(page, 'ApplicationBarcode', barcodeSettings.bounds, {
            fields: ['ApplicationId'],
            valueFormat: ej.pdf.PdfBarcodeValueFormat.TabDelimited,
            barcodeOptions: barcodeSettings.options
        });
        barcodeField.setAppearance(true);
        form.add(barcodeField);
    }

    // Adds a second barcode containing all current form values.
    function addFormDataBarcode(pdfDocument, form, values) {
        const page = pdfDocument.getPage(0);
        const graphics = page.graphics;
        const contentFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 10);
        const brush = new ej.pdf.PdfBrush({ r: 0, g: 0, b: 0 });
        const barcodeX = 225;
        const barcodeY = 670;
        const barcodeSize = 70;

        // Display the explanation beside the barcode as shown in the reference layout.
        graphics.drawString('Form data is encoded in this', contentFont, { x: 48, y: 676, width: 135, height: 12 }, brush);
        graphics.drawString('barcode. Scan to access', contentFont, { x: 48, y: 688, width: 135, height: 12 }, brush);
        graphics.drawString('the details.', contentFont, { x: 48, y: 700, width: 135, height: 12 }, brush);

        // QR and PDF417 barcodes encode the complete text stored in the hidden field.
        const barcodeSettings = getFormDataBarcodeSettings(values.barcodeSymbology, barcodeX, barcodeY);
        const formDataBarcode = new ej.pdf.PdfBarcodeField(page, 'FormDataBarcode', barcodeSettings.bounds, {
            fields: ['name', 'gender', 'dob', 'email', 'state', 'newsletter'],
            valueFormat: ej.pdf.PdfBarcodeValueFormat.TabDelimited,
            barcodeOptions: barcodeSettings.options
        });
        formDataBarcode.setAppearance(true);
        formDataBarcode.flatten = true;
        form.add(formDataBarcode);
    }

    // Returns square Application ID barcode bounds and options for the selected symbology.
    function getBarcodeSettings(symbologyName, x, y) {
        if (symbologyName === 'PDF417') {
            return {
                bounds: { x: x - 22, y: y + 10, width: 120, height: 45 },
                options: { symbology: ej.pdf.PdfBarcodeSymbology.PDF417, xDimention: 2 }
            };
        }
        if (symbologyName === 'DataMatrix') {
            return {
                bounds: { x: x, y: y + 5, width: 80, height: 80 },
                options: { symbology: ej.pdf.PdfBarcodeSymbology.DataMatrix, xDimention: 4 }
            };
        }
        return {
            bounds: { x: x, y: y, width: 90, height: 90 },
            options: { symbology: ej.pdf.PdfBarcodeSymbology.QR, xDimention: 4, errorCorrectionLevel: ej.pdf.PdfQRErrorCorrectionLevel.Medium }
        };
    }

    // Returns the bounds and options for the form-data QR or PDF417 barcode.
    function getFormDataBarcodeSettings(symbologyName, x, y) {
        if (symbologyName === 'PDF417') {
            return {
                bounds: { x: x, y: y, width: 150, height: 65 },
                options: { symbology: ej.pdf.PdfBarcodeSymbology.PDF417, xDimention: 1, includeFieldNames: true }
            };
        }
        else if (symbologyName === 'DataMatrix') {
            return {
                bounds: { x: x - 5, y: 670, width: 80, height: 80 },
                options: { symbology: ej.pdf.PdfBarcodeSymbology.DataMatrix, xDimention: 4, includeFieldNames: true }
            };
        }
        return {
            bounds: { x: x - 15, y: y - 2, width: 80, height: 80 },
            options: { symbology: ej.pdf.PdfBarcodeSymbology.QR, xDimention: 2, errorCorrectionLevel: ej.pdf.PdfQRErrorCorrectionLevel.Medium, includeFieldNames: true }
        };
    }

    // Selects the combo box item matching the given value.
    function selectComboBoxValue(field, value) {
        const index = stateOptions.indexOf(value);
        if (index >= 0 && index < field.itemsCount) {
            field.selectedIndex = index;
        }
    }

    // Downloads the unfilled template PDF for viewing.
    async function viewPdf() {
        if (viewBusy) {
            return;
        }
        viewBusy = true;
        setButtonsDisabled(true);
        const pdfBytes = await fetchAsUint8Array(templateUrl);
        downloadBlob(new Blob([pdfBytes.buffer], { type: 'application/pdf' }), 'FormFillings.pdf');
        viewBusy = false;
        setButtonsDisabled(false);
    }

    // Reads the current values of all input controls.
    function getFormValues() {
        let dob = '';
        if (dobPicker.value) {
            const date = dobPicker.value;
            dob = pad(date.getMonth() + 1) + '/' + pad(date.getDate()) + '/' + date.getFullYear();
        }
        return {
            name: nameTextBox.value || '',
            gender: String(genderDropDown.value || 'Male'),
            dob: dob,
            email: emailTextBox.value || '',
            state: String(stateDropDown.value || ''),
            newsletter: newsletterCheckBox.checked,
            barcodeSymbology: String(barcodeDropDown.value || 'QR')
        };
    }

    // Creates a random six-digit application ID.
    function createApplicationId() {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    // Pads single-digit numbers with a leading zero.
    function pad(value) {
        return value < 10 ? '0' + value : String(value);
    }

    // Finds a form field by its name.
    function findByName(form, name) {
        for (let index = 0; index < form.count; index++) {
            const field = form.fieldAt(index);
            if (field && field.name === name) {
                return field;
            }
        }
        return undefined;
    }

    // Enables or disables the action buttons during processing.
    function setButtonsDisabled(disabled) {
        viewButton.disabled = disabled;
        fillButton.disabled = disabled;
        flattenButton.disabled = disabled;
    }

    // Expose functions for the sample runner environment.
    this.viewPdf = viewPdf;
    this.fillPdf = fillPdf;
};

// Triggers a browser download for the given blob.
function downloadBlob(blob, fileName) {
    const objectUrl = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = objectUrl;
    anchor.download = fileName;
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
    URL.revokeObjectURL(objectUrl);
}

// Fetches a URL and returns its content as raw bytes.
async function fetchAsUint8Array(url) {
    const response = await fetch(url, { cache: 'no-cache' });
    if (!response.ok) {
        throw new Error('Failed to fetch ' + url + ': ' + response.status + ' ' + response.statusText);
    }
    return new Uint8Array(await response.arrayBuffer());
}