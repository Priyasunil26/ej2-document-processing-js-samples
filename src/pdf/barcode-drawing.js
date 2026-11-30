/* jshint esversion: 11 */
// Shared black and white colors used by all barcodes.
var blackColor = { r: 0, g: 0, b: 0 };
var whiteColor = { r: 255, g: 255, b: 255 };
// Common left position for all barcodes and headings.
var barcodeX = 25;
// Common left position for the details text column.
var detailsX = 250;
var squareBarcodeSize = 100;
var qrLogoUrl = 'https://document.syncfusion.com/content/pdf-resources/qrlogo.png';

this.default = function () {
    // Generate the barcode document when the button is clicked.
    var button = new ej.buttons.Button({}, '#generate-pdf');
    button.element.onclick = function () {
        generateBarcodePdf();
    };

    // Creates a document with one 2D barcode page and two 1D barcode pages.
    async function generateBarcodePdf() {
        // Load the QR logo image used by the website QR barcode.
        var logoImage = new ej.pdf.PdfBitmap(await readImageBytes(qrLogoUrl, 'qrlogo.png'));
        var pdfDocument = new ej.pdf.PdfDocument();
        var blackBrush = new ej.pdf.PdfBrush(blackColor);
        var separatorPen = new ej.pdf.PdfPen(blackColor, 0.5);
        var titleFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 15, ej.pdf.PdfFontStyle.bold);
        var headingFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 12, ej.pdf.PdfFontStyle.bold);
        var contentFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.timesRoman, 9, ej.pdf.PdfFontStyle.regular);
        drawTwoDimensionalBarcodes(pdfDocument, blackBrush, separatorPen, titleFont, headingFont, contentFont, logoImage);
        drawLinearBarcodePageOne(pdfDocument, blackBrush, separatorPen, titleFont, headingFont, contentFont);
        drawLinearBarcodePageTwo(pdfDocument, blackBrush, separatorPen, titleFont, headingFont, contentFont);
        pdfDocument.save('Barcode.pdf');
        pdfDocument.destroy();
    }

    // Draws all 2D barcodes (QR, DataMatrix and PDF417) on a single page.
    function drawTwoDimensionalBarcodes(pdfDocument, brush, pen, titleFont, headingFont, contentFont, logoImage) {
        var page = pdfDocument.addPage();
        var graphics = page.graphics;
        var pageWidth = graphics.clientSize.width;
        drawCenteredTitle(graphics, pageWidth, '2D Barcodes', titleFont, brush);
        drawQrBarcodeSection(page, graphics, pageWidth, brush, pen, headingFont, contentFont);
        drawWebsiteQrBarcodeSection(page, graphics, pageWidth, brush, pen, headingFont, contentFont, logoImage);
        drawSquareDataMatrixSection(page, graphics, pageWidth, brush, pen, headingFont, contentFont);
        drawRectangularDataMatrixSection(page, graphics, pageWidth, brush, pen, headingFont, contentFont);
        drawPdf417Section(page, graphics, pageWidth, brush, headingFont, contentFont);
    }

    // Draws the first QR barcode with binary input data.
    function drawQrBarcodeSection(page, graphics, pageWidth, brush, pen, headingFont, contentFont) {
        var encodedValue = 'Syncfusion Essential Studio Enterprise edition $995';
        drawText(graphics, 'QR Barcode', headingFont, brush, barcodeX, 65, 200, 20);
        var qrBarcode = new ej.pdf.PdfQRBarcode(encodedValue, {
            errorCorrectionLevel: ej.pdf.PdfQRErrorCorrectionLevel.High,
            xDimension: 2,
            foreColor: blackColor,
            backColor: whiteColor
        });
        qrBarcode.draw(page, { x: barcodeX, y: 95, width: squareBarcodeSize, height: squareBarcodeSize });
        drawText(graphics, 'Input Type : Eight Bit Binary', contentFont, brush, detailsX, 130, pageWidth - detailsX - 10, 15);
        drawText(graphics, 'Encoded Data : ' + encodedValue, contentFont, brush, detailsX, 145, pageWidth - detailsX - 10, 40);
        drawSeparator(graphics, pen, pageWidth, 205);
    }

    // Draws the website QR barcode with a centered logo image.
    function drawWebsiteQrBarcodeSection(page, graphics, pageWidth, brush, pen, headingFont, contentFont, logoImage) {
        var encodedValue = 'https://www.syncfusion.com';
        drawText(graphics, 'QR Barcode with Image', headingFont, brush, barcodeX, 220, 200, 20);
        var qrBarcode = new ej.pdf.PdfQRBarcode(encodedValue, {
            errorCorrectionLevel: ej.pdf.PdfQRErrorCorrectionLevel.High,
            xDimension: 2,
            foreColor: blackColor,
            backColor: whiteColor,
            logo: { data: logoImage, size: { width: 24, height: 24 } }
        });
        qrBarcode.draw(page, { x: barcodeX, y: 250, width: 80, height: 80 });
        drawText(graphics, 'Encoded Data : ' + encodedValue, contentFont, brush, detailsX, 285, pageWidth - detailsX - 10, 30);
        drawSeparator(graphics, pen, pageWidth, 340);
    }

    // Draws the DataMatrix barcode with a square symbol.
    function drawSquareDataMatrixSection(page, graphics, pageWidth, brush, pen, headingFont, contentFont) {
        var encodedValue = '5575235 Win7 4GB 64bit 7Jun2010';
        drawText(graphics, 'Data Matrix Barcode', headingFont, brush, barcodeX, 355, 200, 20);
        var dataMatrixBarcode = new ej.pdf.PdfDataMatrixBarcode(encodedValue, {
            xDimension: 4,
            // Zero quiet zone keeps the symbol aligned with the other barcodes.
            quietZone: { all: 0 },
            foreColor: blackColor,
            backColor: whiteColor
        });
        dataMatrixBarcode.draw(page, { x: barcodeX, y: 385, width: squareBarcodeSize, height: squareBarcodeSize });
        drawText(graphics, 'Symbol Type : Square', contentFont, brush, detailsX, 405, pageWidth - detailsX - 10, 15);
        drawText(graphics, 'Encoded Data : ' + encodedValue, contentFont, brush, detailsX, 425, pageWidth - detailsX - 10, 30);
        drawSeparator(graphics, pen, pageWidth, 500);
    }

    // Draws the DataMatrix barcode with a rectangular symbol.
    function drawRectangularDataMatrixSection(page, graphics, pageWidth, brush, pen, headingFont, contentFont) {
        var encodedValue = 'TYPE 3523 - ETWS/N FE- SDFHW 06/08';
        drawText(graphics, 'Data Matrix Barcode', headingFont, brush, barcodeX, 515, 200, 20);
        var dataMatrixBarcode = new ej.pdf.PdfDataMatrixBarcode(encodedValue, {
            xDimension: 3,
            // Fixed 16 x 48 module grid produces the rectangular symbol shape.
            symbolSize: ej.pdf.PdfDataMatrixSize.Size16x48,
            quietZone: { all: 0 },
            foreColor: blackColor,
            backColor: whiteColor
        });
        dataMatrixBarcode.draw(page, { x: barcodeX, y: 545, width: squareBarcodeSize, height: squareBarcodeSize });
        drawText(graphics, 'Symbol Type : Rectangle', contentFont, brush, detailsX, 570, pageWidth - detailsX - 10, 15);
        drawText(graphics, 'Encoded Data : ' + encodedValue, contentFont, brush, detailsX, 590, pageWidth - detailsX - 10, 30);
        drawSeparator(graphics, pen, pageWidth, 625);
    }

    // Draws the PDF417 barcode with automatic error correction.
    function drawPdf417Section(page, graphics, pageWidth, brush, headingFont, contentFont) {
        var encodedValue = 'https://www.syncfusion.com/';
        drawText(graphics, 'PDF417 Barcode', headingFont, brush, barcodeX, 645, 200, 20);
        var pdf417Barcode = new ej.pdf.Pdf417Barcode(encodedValue, {
            errorCorrectionLevel: ej.pdf.Pdf417ErrorCorrectionLevel.Auto,
            xDimension: 1,
            foreColor: blackColor,
            backColor: whiteColor
        });
        pdf417Barcode.draw(page, { x: barcodeX, y: 675, width: 200, height: 50 });
        drawText(graphics, 'Encoded Data : ' + encodedValue, contentFont, brush, detailsX, 695, pageWidth - detailsX - 10, 30);
    }

    // Draws the first page of 1D barcodes (Code39, Code11, Codabar, Code32 and Code93).
    function drawLinearBarcodePageOne(pdfDocument, brush, pen, titleFont, headingFont, contentFont) {
        var page = pdfDocument.addPage();
        var graphics = page.graphics;
        var pageWidth = graphics.clientSize.width;
        drawCenteredTitle(graphics, pageWidth, '1D/Linear Barcodes', titleFont, brush);
        drawText(graphics, 'Code39 Barcode', headingFont, brush, barcodeX, 55, 170, 20);
        var code39 = new ej.pdf.PdfCode39Barcode('CODE39$', createLinearBarcodeOptions());
        code39.draw(page, { x: barcodeX, y: 80 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 80, 'Code39', '0-9, A-Z, -, ., $, /, +, %, SPACE');
        drawSeparator(graphics, pen, pageWidth, 150);
        drawText(graphics, 'Code39 Extended Barcode', headingFont, brush, barcodeX, 165, 190, 20);
        var code39Extended = new ej.pdf.PdfCode39ExtendedBarcode('CODE39Ext', createLinearBarcodeOptions());
        code39Extended.draw(page, { x: barcodeX, y: 190 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 200, 'Code39 Extended', 'All 128 ASCII characters');
        drawSeparator(graphics, pen, pageWidth, 260);
        drawText(graphics, 'Code11 Barcode', headingFont, brush, barcodeX, 275, 170, 20);
        var code11 = new ej.pdf.PdfCode11Barcode('012345678', createLinearBarcodeOptions());
        code11.draw(page, { x: barcodeX, y: 300 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 310, 'Code11', '0-9 and dash (-)');
        drawSeparator(graphics, pen, pageWidth, 370);
        drawText(graphics, 'Codabar Barcode', headingFont, brush, barcodeX, 385, 170, 20);
        var codabar = new ej.pdf.PdfCodabarBarcode('0123', createLinearBarcodeOptions());
        codabar.draw(page, { x: barcodeX, y: 410 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 420, 'Codabar', '0-9, -, $, :, /, ., +');
        drawSeparator(graphics, pen, pageWidth, 480);
        drawText(graphics, 'Code32 Barcode', headingFont, brush, barcodeX, 495, 170, 20);
        var code32 = new ej.pdf.PdfCode32Barcode('01234567', createLinearBarcodeOptions());
        code32.draw(page, { x: barcodeX, y: 520 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 530, 'Code32', '0-9');
        drawSeparator(graphics, pen, pageWidth, 590);
        drawText(graphics, 'Code93 Barcode', headingFont, brush, barcodeX, 605, 170, 20);
        var code93 = new ej.pdf.PdfCode93Barcode('ABC 123456', createLinearBarcodeOptions());
        code93.draw(page, { x: barcodeX, y: 630 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 640, 'Code93', '0-9, A-Z, -, ., $, /, +, %, SPACE');
    }

    // Draws the second page of 1D barcodes (Code93 Extended, Code128 A/B/C, UPC-A, EAN-13 and EAN-8).
    function drawLinearBarcodePageTwo(pdfDocument, brush, pen, titleFont, headingFont, contentFont) {
        var page = pdfDocument.addPage();
        var graphics = page.graphics;
        var pageWidth = graphics.clientSize.width;
        drawCenteredTitle(graphics, pageWidth, '1D/Linear Barcodes', titleFont, brush);
        drawText(graphics, 'Code93 Extended Barcode', headingFont, brush, barcodeX, 40, 190, 20);
        var code93Extended = new ej.pdf.PdfCode93ExtendedBarcode('(abc) 123456', {
            barHeight: 45,
            narrowBarWidth: 0.7,
            textGap: 2,
            foreColor: blackColor,
            backColor: whiteColor
        });
        code93Extended.draw(page, { x: barcodeX, y: 65 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 65, 'Code93 Extended', 'All 128 ASCII characters');
        drawSeparator(graphics, pen, pageWidth, 135);
        drawText(graphics, 'Code128 A Barcode', headingFont, brush, barcodeX, 150, 170, 20);
        var code128A = new ej.pdf.PdfCode128ABarcode('ABCD 12345', createLinearBarcodeOptions());
        code128A.draw(page, { x: barcodeX, y: 175 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 175, 'Code128 A', 'ASCII values 0 to 95');
        drawSeparator(graphics, pen, pageWidth, 235);
        drawText(graphics, 'Code128 B Barcode', headingFont, brush, barcodeX, 250, 170, 20);
        var code128B = new ej.pdf.PdfCode128BBarcode('12345 abcd', createLinearBarcodeOptions());
        code128B.draw(page, { x: barcodeX, y: 275 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 275, 'Code128 B', 'ASCII values 32 to 127');
        drawSeparator(graphics, pen, pageWidth, 335);
        drawText(graphics, 'Code128 C Barcode', headingFont, brush, barcodeX, 350, 170, 20);
        var code128C = new ej.pdf.PdfCode128CBarcode('001122334455', createLinearBarcodeOptions());
        code128C.draw(page, { x: barcodeX, y: 375 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 375, 'Code128 C', '0-9 in digit pairs');
        drawSeparator(graphics, pen, pageWidth, 435);
        // Drawing UPC-A barcode.
        drawText(graphics, 'UPC-A Barcode', headingFont, brush, barcodeX, 450, 170, 20);
        var upcBarcode = new ej.pdf.PdfUpcABarcode('01234567890', createLinearBarcodeOptions());
        upcBarcode.draw(page, { x: barcodeX, y: 475 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 475, 'UPC-A', '0-9');
        drawSeparator(graphics, pen, pageWidth, 535);
        drawText(graphics, 'EAN-13 Barcode', headingFont, brush, barcodeX, 550, 170, 20);
        var ean13 = new ej.pdf.PdfEan13Barcode('012345678910', createLinearBarcodeOptions());
        ean13.draw(page, { x: barcodeX, y: 575 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 575, 'EAN-13', '0-9');
        drawSeparator(graphics, pen, pageWidth, 635);
        drawText(graphics, 'EAN-8 Barcode', headingFont, brush, barcodeX, 650, 170, 20);
        var ean8 = new ej.pdf.PdfEan8Barcode('0123456', createLinearBarcodeOptions());
        ean8.draw(page, { x: barcodeX, y: 675 });
        drawBarcodeInformation(graphics, brush, contentFont, detailsX, 675, 'EAN-8', '0-9');
    }

    // Fetches an image file from the given URL as raw bytes.
    async function readImageBytes(fileUrl, fileName) {
        var response = await fetch(fileUrl, { cache: 'no-cache' });
        if (!response.ok) {
            throw new Error('Unable to load ' + fileName + ': ' + response.status + ' ' + response.statusText);
        }
        return new Uint8Array(await response.arrayBuffer());
    }

    // Creates the shared dimension options for all 1D barcodes.
    function createLinearBarcodeOptions() {
        return {
            barHeight: 45,
            narrowBarWidth: 1,
            textGap: 2,
            foreColor: blackColor,
            backColor: whiteColor
        };
    }

    // Draws the type and allowed characters text beside a 1D barcode.
    function drawBarcodeInformation(graphics, brush, font, x, y, barcodeType, allowedCharacters) {
        drawText(graphics, 'Type : ' + barcodeType, font, brush, x, y, 265, 15);
        drawText(graphics, 'Allowed Characters : ' + allowedCharacters, font, brush, x, y + 20, 265, 35);
    }

    // Draws a horizontally centered page title.
    function drawCenteredTitle(graphics, pageWidth, text, font, brush) {
        var estimatedTextWidth = text.length * 8;
        var titleX = (pageWidth - estimatedTextWidth) / 2;
        graphics.drawString(text, font, { x: Math.max(0, titleX), y: 10, width: estimatedTextWidth + 20, height: 25 }, brush);
    }

    // Draws a single text line at the given bounds.
    function drawText(graphics, text, font, brush, x, y, width, height) {
        graphics.drawString(text, font, { x: x, y: y, width: width, height: height }, brush);
    }

    // Draws a horizontal separator line across the page.
    function drawSeparator(graphics, pen, pageWidth, y) {
        graphics.drawLine(pen, { x: 0, y: y }, { x: pageWidth, y: y });
    }
};