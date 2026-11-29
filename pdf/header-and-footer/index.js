ej.base.enableRipple(window.ripple)
/* jshint esversion: 11 */


    var button = new ej.buttons.Button();
    button.appendTo('#successbtn');

    /**
     * Fetches text content from the specified path.
     *
     * @param {string} filePath Path of the text file.
     * @returns {Promise<string>} Text content loaded from the file.
     */
    async function fetchTextContent(filePath) {
        var response = await fetch(filePath, { cache: 'no-cache' });

        if (!response.ok) {
            throw new Error('Failed to load text from ' + filePath + ': ' + response.status + ' ' + response.statusText);
        }

        return response.text();
    }

    /**
     * Fetches an image and converts it into a Uint8Array.
     *
     * @param {string} imagePath Path of the image file.
     * @returns {Promise<Uint8Array>} Image data as a Uint8Array.
     */
    async function fetchImageAsUint8Array(imagePath) {
        var response = await fetch(imagePath, { cache: 'no-cache' });

        if (!response.ok) {
            throw new Error('Failed to load image from ' + imagePath + ': ' + response.status + ' ' + response.statusText);
        }

        return new Uint8Array(await response.arrayBuffer());
    }

    /**
     * Parses the fetched text into individual page sections.
     *
     * @param {string} content Text content to parse.
     * @returns {Array<Array<Object>>} Parsed page content.
     */
    function parsePages(content) {
        return content
            .split('[PAGE]')
            .map(function (part) {
                return part.trim();
            })
            .filter(function (part) {
                return part.length > 0;
            })
            .map(function (part) {
                return part
                    .split(/\r?\n/)
                    .map(function (line) {
                        return line.trim();
                    })
                    .filter(function (line) {
                        return line.length > 0;
                    })
                    .map(function (line) {
                        var match = line.match(/^\[([A-Z_]+)\](.*)$/);
                        return match ? { type: match[1], text: match[2].trim() } : { type: 'BODY', text: line };
                    });
            });
    }

    /**
     * Creates and downloads the PDF document.
     *
     * @returns {Promise<void>} Promise that resolves when complete.
     */
    async function createHeaderAndFooter() {
        button.disabled = true;
        var document = new ej.pdf.PdfDocument();

        try {
            var imageUrl = 'https://document.syncfusion.com/content/pdf-resources/Organized_work.png';
            var contentUrl = 'https://document.syncfusion.com/content/pdf-resources/Organized_work.txt';

            var resources = await Promise.all([
                fetchImageAsUint8Array(imageUrl),
                fetchTextContent(contentUrl)
            ]);

            var imageBytes = resources[0];
            var content = resources[1];
            var pageSections = parsePages(content);

            if (pageSections.length === 0) {
                throw new Error('The content file does not contain any valid [PAGE] sections.');
            }

            document.setDocumentInformation({
                title: 'Effective Work Planning',
                author: 'Documentation Team',
                subject: 'Strategies for planning, coordination, and continuous improvement',
                keywords: 'planning, coordination, quality, risk, improvement',
                creator: 'PDF Header and Footer Sample',
                producer: 'PDF Document Generator',
                language: 'en-us'
            });

            /*
             * Create a temporary page only to obtain the default page width.
             * This page will be removed after configuring the header template.
             */
            var temporaryPage = document.addPage();
            var pageWidth = temporaryPage.graphics.clientSize.width;
            var headerHeight = 72;
            var footerHeight = 42;

            // Define brushes.
            var navyBrush = new ej.pdf.PdfBrush({ r: 28, g: 53, b: 86 });
            var blueBrush = new ej.pdf.PdfBrush({ r: 35, g: 65, b: 110 });
            var orangeBrush = new ej.pdf.PdfBrush({ r: 232, g: 142, b: 45 });
            var pageBrush = new ej.pdf.PdfBrush({ r: 239, g: 244, b: 249 });
            var whiteBrush = new ej.pdf.PdfBrush({ r: 255, g: 255, b: 255 });
            var blackBrush = new ej.pdf.PdfBrush({ r: 25, g: 35, b: 45 });
            var grayBrush = new ej.pdf.PdfBrush({ r: 85, g: 95, b: 105 });
            var lightBlueBrush = new ej.pdf.PdfBrush({ r: 230, g: 238, b: 247 });
            var highlightBrush = new ej.pdf.PdfBrush({ r: 250, g: 244, b: 232 });
            var headerSubtitleBrush = new ej.pdf.PdfBrush({ r: 205, g: 218, b: 232 });

            // Define pens.
            var whitePen = new ej.pdf.PdfPen({ r: 255, g: 255, b: 255 }, 1);
            var bluePen = new ej.pdf.PdfPen({ r: 35, g: 65, b: 110 }, 1);
            var checkpointPen = new ej.pdf.PdfPen({ r: 35, g: 65, b: 110 }, 3);

            // Define fonts.
            var headerTitleFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 15, ej.pdf.PdfFontStyle.bold);
            var headerSubtitleFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 8, ej.pdf.PdfFontStyle.regular);
            var footerFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 8, ej.pdf.PdfFontStyle.regular);
            var sectionFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 8, ej.pdf.PdfFontStyle.bold);
            var bodyFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.regular);
            var boldFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.bold);
            var italicFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.italic);
            var underlineFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.underline);
            var pageTitleFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 17, ej.pdf.PdfFontStyle.bold);
            var headingFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 12, ej.pdf.PdfFontStyle.bold);
            var checkpointFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 9, ej.pdf.PdfFontStyle.italic);
            var pageIndexFont = document.embedFont(ej.pdf.PdfFontFamily.helvetica, 12, ej.pdf.PdfFontStyle.bold);

            // Define string formats.
            var headerFormat = new ej.pdf.PdfStringFormat();
            headerFormat.alignment = ej.pdf.PdfTextAlignment.left;
            headerFormat.lineAlignment = ej.pdf.PdfVerticalAlignment.middle;

            var pageNumberFormat = new ej.pdf.PdfStringFormat();
            pageNumberFormat.alignment = ej.pdf.PdfTextAlignment.right;
            pageNumberFormat.lineAlignment = ej.pdf.PdfVerticalAlignment.middle;

            var bodyFormat = new ej.pdf.PdfStringFormat();
            bodyFormat.alignment = ej.pdf.PdfTextAlignment.justify;

            var leftFormat = new ej.pdf.PdfStringFormat();
            leftFormat.alignment = ej.pdf.PdfTextAlignment.left;

            // Create the header template.
            var headerImage = new ej.pdf.PdfBitmap(imageBytes);
            var header = new ej.pdf.PdfPageTemplateElement({ width: pageWidth, height: headerHeight });

            header.graphics.drawRectangle(
                { x: 0, y: 0, width: pageWidth, height: headerHeight },
                undefined,
                navyBrush
            );

            header.graphics.drawRectangle(
                { x: pageWidth - 112, y: 0, width: 112, height: headerHeight },
                undefined,
                orangeBrush
            );

            header.graphics.drawImage(headerImage, {
                x: pageWidth - 91,
                y: 7,
                width: 58,
                height: 58
            });

            header.graphics.drawString(
                'Effective Work Planning',
                headerTitleFont,
                { x: 28, y: 13, width: pageWidth - 165, height: 24 },
                whiteBrush,
                headerFormat
            );

            var subtitle = 'Strategies for Planning, Coordination, and Continuous Improvement';

            header.graphics.drawString(
                subtitle,
                headerSubtitleFont,
                { x: 28, y: 39, width: pageWidth - 165, height: 15 },
                headerSubtitleBrush,
                headerFormat
            );

            header.graphics.drawLine(
                whitePen,
                { x: 28, y: headerHeight - 8 },
                { x: pageWidth - 135, y: headerHeight - 8 }
            );

            /*
             * Apply the template before creating the actual content pages.
             * This ensures the header is applied to the first page also.
             */
            document.template.top = { template: header };

            // Remove the temporary page used to obtain the page width.
            document.removePage(0);

            // Create every content page after assigning the header template.
            var pages = [];

            for (var pageCreationIndex = 0; pageCreationIndex < pageSections.length; pageCreationIndex++) {
                pages.push(document.addPage());
            }

            // Draw page backgrounds and footers.
            pages.forEach(function (currentPage, pageIndex) {
                var graphics = currentPage.graphics;
                var clientWidth = graphics.clientSize.width;
                var clientHeight = graphics.clientSize.height;
                var footerY = clientHeight - footerHeight;

                graphics.drawRectangle(
                    { x: 0, y: 0, width: clientWidth, height: clientHeight },
                    undefined,
                    pageBrush
                );

                graphics.drawRectangle(
                    { x: 20, y: 12, width: clientWidth - 40, height: footerY - 18 },
                    undefined,
                    whiteBrush
                );

                graphics.drawRectangle(
                    { x: 20, y: 12, width: 9, height: footerY - 18 },
                    undefined,
                    navyBrush
                );

                graphics.drawRectangle(
                    { x: clientWidth - 76, y: 12, width: 56, height: 25 },
                    undefined,
                    orangeBrush
                );

                graphics.drawString(
                    String(pageIndex + 1).padStart(2, '0'),
                    pageIndexFont,
                    { x: clientWidth - 66, y: 16, width: 36, height: 15 },
                    whiteBrush,
                    leftFormat
                );

                graphics.drawRectangle(
                    { x: 0, y: footerY, width: clientWidth, height: footerHeight },
                    undefined,
                    navyBrush
                );

                graphics.drawRectangle(
                    { x: 0, y: footerY, width: 10, height: footerHeight },
                    undefined,
                    orangeBrush
                );

                graphics.drawString(
                    'Effective Work Planning',
                    footerFont,
                    { x: 25, y: footerY + 12, width: 190, height: 18 },
                    whiteBrush
                );

                var pageNumber = 'Page ' + (pageIndex + 1) + ' of ' + pages.length;

                graphics.drawString(
                    pageNumber,
                    footerFont,
                    { x: clientWidth - 125, y: footerY + 12, width: 100, height: 18 },
                    whiteBrush,
                    pageNumberFormat
                );
            });

            // Render each content section.
            pageSections.forEach(function (lines, pageIndex) {
                var currentPage = pages[pageIndex];
                var currentGraphics = currentPage.graphics;
                var currentPageWidth = currentGraphics.clientSize.width;
                var contentX = 47;
                var contentWidth = currentPageWidth - 94;
                var y = 24;

                currentGraphics.drawRectangle(
                    { x: contentX, y: y, width: 92, height: 18 },
                    undefined,
                    orangeBrush
                );

                currentGraphics.drawString(
                    'SECTION ' + (pageIndex + 1),
                    sectionFont,
                    { x: contentX + 8, y: y + 3, width: 76, height: 12 },
                    whiteBrush,
                    leftFormat
                );

                y += 31;

                lines.forEach(function (line) {
                    var font = bodyFont;
                    var brush = blackBrush;
                    var height = 42;
                    var spacing = 7;
                    var format = bodyFormat;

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
                        currentGraphics.drawRectangle(
                            { x: contentX, y: y + 2, width: 4, height: height - 4 },
                            undefined,
                            orangeBrush
                        );

                        currentGraphics.drawString(
                            line.text,
                            font,
                            { x: contentX + 12, y: y, width: contentWidth - 12, height: height },
                            brush,
                            format
                        );
                    } else if (line.type === 'CHECKPOINT') {
                        currentGraphics.drawRectangle(
                            { x: contentX, y: y, width: contentWidth, height: height },
                            undefined,
                            lightBlueBrush
                        );

                        currentGraphics.drawLine(
                            checkpointPen,
                            { x: contentX, y: y },
                            { x: contentX, y: y + height }
                        );

                        currentGraphics.drawString(
                            line.text,
                            font,
                            { x: contentX + 13, y: y + 6, width: contentWidth - 26, height: height - 12 },
                            brush,
                            format
                        );
                    } else if (line.type === 'BOLD') {
                        currentGraphics.drawRectangle(
                            { x: contentX, y: y, width: contentWidth, height: height },
                            undefined,
                            highlightBrush
                        );

                        currentGraphics.drawString(
                            line.text,
                            font,
                            { x: contentX + 11, y: y + 4, width: contentWidth - 22, height: height - 8 },
                            brush,
                            format
                        );
                    } else {
                        currentGraphics.drawString(
                            line.text,
                            font,
                            { x: contentX, y: y, width: contentWidth, height: height },
                            brush,
                            format
                        );
                    }

                    y += height + spacing;
                });

                var separatorY = currentGraphics.clientSize.height - footerHeight - 18;

                currentGraphics.drawLine(
                    bluePen,
                    { x: contentX, y: separatorY },
                    { x: currentPageWidth - 47, y: separatorY }
                );
            });

            await Promise.resolve(document.save('HeadersAndFooters.pdf'));
        } catch (error) {
            console.error('Failed to generate the report PDF:', error);
        } finally {
            document.destroy();
            button.disabled = false;
        }
    }

    button.element.onclick = function () {
        createHeaderAndFooter();
    };

    this.createHeaderAndFooter = createHeaderAndFooter;
