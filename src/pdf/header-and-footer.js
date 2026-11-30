/* jshint esversion: 11 */

this.default = function () {
    // Button Initialization
    const button = new ej.buttons.Button({});
    button.appendTo('#successbtn');

    // Generate PDF Button Click
    button.element.onclick = async function () {
        const pdfDocument = new ej.pdf.PdfDocument();

        try {
            // ===== Load Resources =====
            const imageBytes = await fetchImageAsUint8Array('https://document.syncfusion.com/content/pdf-resources/Organized_work.png');
            const content = await fetchTextContent('https://document.syncfusion.com/content/pdf-resources/Organized_work.txt');
            const pageSections = parsePages(content);

            pdfDocument.setDocumentInformation({
                title: 'Effective Work Planning',
                author: 'Documentation Team',
                subject: 'Strategies for planning, coordination, and continuous improvement',
                keywords: 'planning, coordination, quality, risk, improvement',
                creator: 'PDF Header and Footer Sample',
                producer: 'PDF Document Generator',
                language: 'en-us'
            });

            // ===== Setup Page Dimensions =====
            const pageSettings = new ej.pdf.PdfPageSettings();
            pageSettings.margins = new ej.pdf.PdfMargins(40);
            pageSettings.size = { width: 595, height: 842 };

            const pageWidth = pageSettings.size.width - (pageSettings.margins.left + pageSettings.margins.right);
            const headerHeight = 72;
            const footerHeight = 42;

            // ===== Define Color Brushes and Pens =====
            const navyBrush = new ej.pdf.PdfBrush({ r: 28, g: 53, b: 86 });
            const blueBrush = new ej.pdf.PdfBrush({ r: 35, g: 65, b: 110 });
            const orangeBrush = new ej.pdf.PdfBrush({ r: 232, g: 142, b: 45 });
            const pageBrush = new ej.pdf.PdfBrush({ r: 239, g: 244, b: 249 });
            const whiteBrush = new ej.pdf.PdfBrush({ r: 255, g: 255, b: 255 });
            const blackBrush = new ej.pdf.PdfBrush({ r: 25, g: 35, b: 45 });
            const grayBrush = new ej.pdf.PdfBrush({ r: 85, g: 95, b: 105 });
            const lightBlueBrush = new ej.pdf.PdfBrush({ r: 230, g: 238, b: 247 });
            const whitePen = new ej.pdf.PdfPen({ r: 255, g: 255, b: 255 }, 1);
            const bluePen = new ej.pdf.PdfPen({ r: 35, g: 65, b: 110 }, 1);

            // ===== Create Header Template =====
            const header = new ej.pdf.PdfPageTemplateElement({ width: pageWidth, height: headerHeight });
            const headerTitleFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 15, ej.pdf.PdfFontStyle.bold);
            const headerSubtitleFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 8);
            const headerFormat = new ej.pdf.PdfStringFormat();

            headerFormat.alignment = ej.pdf.PdfTextAlignment.left;
            headerFormat.lineAlignment = ej.pdf.PdfVerticalAlignment.middle;

            header.graphics.drawRectangle({ x: 0, y: 0, width: pageWidth, height: headerHeight }, navyBrush);
            header.graphics.drawRectangle({ x: pageWidth - 112, y: 0, width: 112, height: headerHeight }, orangeBrush);
            header.graphics.drawImage(new ej.pdf.PdfBitmap(imageBytes), { x: pageWidth - 91, y: 7, width: 58, height: 58 });
            header.graphics.drawString('Effective Work Planning', headerTitleFont, { x: 28, y: 13, width: pageWidth - 165, height: 24 }, whiteBrush, headerFormat);
            header.graphics.drawString('Strategies for Planning, Coordination, and Continuous Improvement', headerSubtitleFont, { x: 28, y: 39, width: pageWidth - 165, height: 15 }, new ej.pdf.PdfBrush({ r: 205, g: 218, b: 232 }), headerFormat);
            header.graphics.drawLine(whitePen, { x: 28, y: headerHeight - 8 }, { x: pageWidth - 135, y: headerHeight - 8 });

            // Assign the header before creating pages.
            pdfDocument.template.top = { template: header };

            // ===== Create Pages for Each Content Section =====
            const pages = [];
            for (let i = 0; i < pageSections.length; i++) {
                pages.push(pdfDocument.addPage(pageSettings));
            }

            // ===== Define Fonts and Formats =====
            const footerFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 8);
            const pageNumberFormat = new ej.pdf.PdfStringFormat();
            pageNumberFormat.alignment = ej.pdf.PdfTextAlignment.right;
            pageNumberFormat.lineAlignment = ej.pdf.PdfVerticalAlignment.middle;

            const sectionFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 8, ej.pdf.PdfFontStyle.bold);
            const bodyFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 10);
            const boldFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.bold);
            const italicFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.italic);
            const underlineFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.underline);
            const pageTitleFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 17, ej.pdf.PdfFontStyle.bold);
            const headingFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 12, ej.pdf.PdfFontStyle.bold);
            const checkpointFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 9, ej.pdf.PdfFontStyle.italic);
            const pageIndexFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 12, ej.pdf.PdfFontStyle.bold);
            const bodyFormat = new ej.pdf.PdfStringFormat();
            bodyFormat.alignment = ej.pdf.PdfTextAlignment.justify;
            const leftFormat = new ej.pdf.PdfStringFormat(ej.pdf.PdfTextAlignment.left);

            // ===== Draw Page Layouts and Footers =====
            pages.forEach((currentPage, pageIndex) => {
                const graphics = currentPage.graphics;
                const clientWidth = graphics.clientSize.width;
                const clientHeight = graphics.clientSize.height;
                const footerY = clientHeight - footerHeight;

                graphics.drawRectangle({ x: 0, y: 0, width: clientWidth, height: clientHeight }, pageBrush);
                graphics.drawRectangle({ x: 20, y: 12, width: clientWidth - 40, height: footerY - 18 }, whiteBrush);
                graphics.drawRectangle({ x: 20, y: 12, width: 9, height: footerY - 18 }, navyBrush);
                graphics.drawRectangle({ x: clientWidth - 76, y: 12, width: 56, height: 25 }, orangeBrush);
                graphics.drawString(`0${pageIndex + 1}`, pageIndexFont, { x: clientWidth - 66, y: 16, width: 36, height: 15 }, whiteBrush, leftFormat);
                graphics.drawRectangle({ x: 0, y: footerY, width: clientWidth, height: footerHeight }, navyBrush);
                graphics.drawRectangle({ x: 0, y: footerY, width: 10, height: footerHeight }, orangeBrush);
                graphics.drawString('Effective Work Planning', footerFont, { x: 25, y: footerY + 12, width: 190, height: 18 }, whiteBrush);
                graphics.drawString(`Page ${pageIndex + 1} of ${pages.length}`, footerFont, { x: clientWidth - 125, y: footerY + 12, width: 100, height: 18 }, whiteBrush, pageNumberFormat);
            });

            // ===== Render Content on Each Page =====
            pageSections.forEach((lines, pageIndex) => {
                const currentPage = pages[pageIndex];
                const contentX = 47;
                const contentWidth = pageWidth - 94;
                let y = 24;

                currentPage.graphics.drawRectangle({ x: contentX, y: y, width: 92, height: 18 }, orangeBrush);
                currentPage.graphics.drawString(`SECTION ${pageIndex + 1}`, sectionFont, { x: contentX + 8, y: y + 3, width: 76, height: 12 }, whiteBrush, leftFormat);
                y += 31;

                lines.forEach((line) => {
                    let font = bodyFont;
                    let brush = blackBrush;
                    let height = 38;
                    let spacing = 7;
                    let format = bodyFormat;

                    switch (line.type) {
                        case 'PAGE_TITLE':
                            font = pageTitleFont;
                            brush = blueBrush;
                            height = 30;
                            spacing = 10;
                            format = leftFormat;
                            break;
                        case 'HEADING':
                            font = headingFont;
                            brush = blueBrush;
                            height = 23;
                            spacing = 5;
                            format = leftFormat;
                            break;
                        case 'BOLD':
                            font = boldFont;
                            height = 30;
                            break;
                        case 'ITALIC':
                            font = italicFont;
                            brush = grayBrush;
                            height = 30;
                            break;
                        case 'UNDERLINE':
                            font = underlineFont;
                            height = 30;
                            break;
                        case 'INTRO':
                            font = italicFont;
                            brush = grayBrush;
                            height = 42;
                            spacing = 11;
                            break;
                        case 'CHECKPOINT':
                            font = checkpointFont;
                            brush = blueBrush;
                            height = 45;
                            spacing = 10;
                            break;
                        default:
                            height = 42;
                            break;
                    }

                    if (line.type === 'HEADING') {
                        currentPage.graphics.drawRectangle({ x: contentX, y: y + 2, width: 4, height: height - 4 }, orangeBrush);
                        currentPage.graphics.drawString(line.text, font, { x: contentX + 12, y: y, width: contentWidth - 12, height: height }, brush, format);
                    } else if (line.type === 'CHECKPOINT') {
                        currentPage.graphics.drawRectangle({ x: contentX, y: y, width: contentWidth, height: height }, lightBlueBrush);
                        currentPage.graphics.drawLine(new ej.pdf.PdfPen({ r: 35, g: 65, b: 110 }, 3), { x: contentX, y: y }, { x: contentX, y: y + height });
                        currentPage.graphics.drawString(line.text, font, { x: contentX + 13, y: y + 6, width: contentWidth - 26, height: height - 12 }, brush, format);
                    } else if (line.type === 'BOLD') {
                        currentPage.graphics.drawRectangle({ x: contentX, y: y, width: contentWidth, height: height }, new ej.pdf.PdfBrush({ r: 250, g: 244, b: 232 }));
                        currentPage.graphics.drawString(line.text, font, { x: contentX + 11, y: y + 4, width: contentWidth - 22, height: height - 8 }, brush, format);
                    } else {
                        currentPage.graphics.drawString(line.text, font, { x: contentX, y: y, width: contentWidth, height: height }, brush, format);
                    }

                    y += height + spacing;
                });

                const separatorY = currentPage.graphics.clientSize.height - footerHeight - 18;
                currentPage.graphics.drawLine(bluePen, { x: contentX, y: separatorY }, { x: currentPage.graphics.clientSize.width - 47, y: separatorY });
            });

            pdfDocument.save('HeadersAndFooters.pdf');
        } catch (error) {
            console.error('Failed to generate the report PDF:', error);
        } finally {
            pdfDocument.destroy();
        }
    };
};

// Fetch text content from URL.
async function fetchTextContent(filePath) {
    const response = await fetch(filePath, { cache: 'no-cache' });
    if (!response.ok) {
        throw new Error('Failed to load text from ' + filePath + ': ' + response.status + ' ' + response.statusText);
    }
    return response.text();
}

// Fetch image from URL and convert it to Uint8Array.
async function fetchImageAsUint8Array(imagePath) {
    const response = await fetch(imagePath, { cache: 'no-cache' });
    if (!response.ok) {
        throw new Error('Failed to load image from ' + imagePath + ': ' + response.status + ' ' + response.statusText);
    }
    return new Uint8Array(await response.arrayBuffer());
}

// Parse pages and content lines from text.
function parsePages(content) {
    var contentPattern = new RegExp('^\\[([A-Z_]+)\\]\\s*(.*)$');

    return content
        .split('[PAGE]')
        .map((part) => part.trim())
        .filter((part) => part.length > 0)
        .map((part) => part.split(/\r?\n/)
            .map((line) => line.trim())
            .filter((line) => line.length > 0)
            .map((line) => {
                var match = contentPattern.exec(line);
                return match ? { type: match[1], text: match[2].trim() } : { type: 'BODY', text: line };
            }));
}