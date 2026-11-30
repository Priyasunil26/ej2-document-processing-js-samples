// Shared black and white colors used across the report tables.
var blackColor = { r: 0, g: 0, b: 0 };
var whiteColor = { r: 255, g: 255, b: 255 };
// Vertical spacing between the report sections.
var sectionSpacing = 20;
// Color palette used by the report sections.
var primaryBlueColor = { r: 37, g: 99, b: 235 };
var darkBlueColor = { r: 30, g: 64, b: 175 };
var lightBlueColor = { r: 239, g: 246, b: 255 };
var borderGrayColor = { r: 148, g: 163, b: 184 };
var lightGrayColor = { r: 241, g: 245, b: 249 };
var darkGrayColor = { r: 51, g: 65, b: 85 };
var greenColor = { r: 21, g: 128, b: 61 };
var lightGreenColor = { r: 240, g: 253, b: 244 };
var redColor = { r: 220, g: 38, b: 38 };
var lightRedColor = { r: 254, g: 242, b: 242 };
var orangeColor = { r: 194, g: 65, b: 12 };
var lightOrangeColor = { r: 255, g: 247, b: 237 };

this.default = function () {
    // Generate the report when the button is clicked.
    var generateButton = new ej.buttons.Button();
    generateButton.appendTo('#generateBtn');
    if (window.productDetail) {
        // Product data already loaded; wire the click directly.
        generateButton.element.onclick = function () {
            generatePdf();
        };
        return;
    }
    // Loads the product data source before wiring the click event.
    var dataSource = document.createElement('script');
    dataSource.setAttribute('type', 'text/javascript');
    dataSource.setAttribute('src', 'src/pdf/data-source.js');
    dataSource.onload = function () {
        generateButton.element.onclick = function () {
            generatePdf();
        };
    };
    document.getElementsByTagName('head')[0].appendChild(dataSource);

    // Creates the product inventory report with four paginated sections.
    function generatePdf() {
        var document = new ej.pdf.PdfDocument();
        var products = window.productDetail;
        // Paginate tables that exceed the remaining page height.
        var layoutFormat = new ej.pdf.PdfLayoutFormat();
        layoutFormat.layout = ej.pdf.PdfLayoutType.paginate;
        var page = document.addPage();
        var nextY = 0;
        // Section 1: product inventory table.
        nextY = drawSectionHeader(page, nextY, 'Product Inventory Report',
            'Current product pricing, availability, and stock status.');
        var overviewResult = drawGrid(page, nextY, createProductInventoryGrid(products), layoutFormat);
        page = overviewResult.page;
        nextY = overviewResult.bounds.y + overviewResult.bounds.height + sectionSpacing;
        // Section 2: product details with nested specification tables.
        nextY = drawSectionHeader(page, nextY, 'Product Details',
            'Product information and technical specifications for every inventory item.');
        var detailsResult = drawGrid(page, nextY, createProductDetailsGrid(products), layoutFormat);
        page = detailsResult.page;
        nextY = detailsResult.bounds.y + detailsResult.bounds.height + sectionSpacing;
        // Section 3: inventory summary cards.
        nextY = drawSectionHeader(page, nextY, 'Inventory Summary',
            'Consolidated product availability and inventory value.');
        var summaryResult = drawGrid(page, nextY, createSummaryGrid(products), layoutFormat);
        page = summaryResult.page;
        nextY = summaryResult.bounds.y + summaryResult.bounds.height + sectionSpacing;
        // Section 4: low stock products table.
        nextY = drawSectionHeader(page, nextY, 'Low Stock Products',
            'Products that require immediate restocking attention.');
        var lowStockResult = drawGrid(page, nextY, createLowStockGrid(products), layoutFormat);
        page = lowStockResult.page;
        nextY = lowStockResult.bounds.y + lowStockResult.bounds.height + sectionSpacing;
        document.save('ProductInventoryReport.pdf');
        document.destroy();
    }

    // Draws a grid and returns the layout result used to position the next section.
    function drawGrid(page, y, grid, layoutFormat) {
        var layoutResult = grid.draw(page, {
            x: 0,
            y: y,
            width: page.graphics.clientSize.width,
            height: page.graphics.clientSize.height - y
        }, layoutFormat);
        return layoutResult;
    }

    // Draws a section title with its description and returns the next drawing position.
    function drawSectionHeader(page, y, title, description) {
        var titleFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 18, ej.pdf.PdfFontStyle.bold);
        var descriptionFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 9, ej.pdf.PdfFontStyle.regular);
        var pageWidth = page.graphics.clientSize.width;
        page.graphics.drawString(title, titleFont, { x: 0, y: y, width: pageWidth, height: 28 }, new ej.pdf.PdfBrush(darkBlueColor));
        page.graphics.drawString(description, descriptionFont, { x: 0, y: y + 32, width: pageWidth, height: 24 }, new ej.pdf.PdfBrush(darkGrayColor));
        return y + 62;
    }

    // Creates the product inventory grid with alternating row colors.
    function createProductInventoryGrid(products) {
        var columnWidths = new Map([[0, 72], [1, 130], [2, 77], [3, 65], [4, 65], [5, 80]]);
        var rows = [createInventoryHeaderRow()];
        // Map product data to the display strings used in table cells.
        products.forEach(function (product, index) {
            rows.push(createInventoryDataRow(product, index));
        });
        var grid = new ej.pdf.PdfGrid(6, columnWidths, rows);
        grid.style = {
            padding: { left: 5, right: 5, top: 6, bottom: 6 },
            textProperties: {
                font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 8, ej.pdf.PdfFontStyle.regular),
                color: new ej.pdf.PdfBrush(darkGrayColor)
            },
            border: createInventoryBorder()
        };
        return grid;
    }

    // Creates the header row of the inventory table.
    function createInventoryHeaderRow() {
        return {
            height: 30,
            cells: [
                createHeaderCell('Product ID'),
                createHeaderCell('Product'),
                createHeaderCell('Category'),
                createHeaderCell('Price'),
                createHeaderCell('Stock'),
                createHeaderCell('Status')
            ]
        };
    }

    // Creates a data row with alternating background color.
    function createInventoryDataRow(product, rowIndex) {
        var rowColor = rowIndex % 2 === 0 ? whiteColor : lightBlueColor;
        return {
            cells: [
                createDataCell(product.ProductID, rowColor),
                createDataCell(product.ProductName, rowColor),
                createDataCell(product.Category, rowColor),
                createDataCell('$' + product.Price.toLocaleString(), rowColor, createRightFormat()),
                createDataCell(product.Units.toString() + ' units', rowColor, createCenterFormat()),
                createStatusCell(product.Status)
            ]
        };
    }

    // Creates solid dark blue borders for the inventory table.
    function createInventoryBorder() {
        return {
            type: ej.pdf.PdfGridBorderType.Outside | ej.pdf.PdfGridBorderType.InsideHorizontal | ej.pdf.PdfGridBorderType.InsideVertical,
            pen: {
                width: 1,
                left: createBorderSide(darkBlueColor, ej.pdf.PdfDashStyle.solid),
                right: createBorderSide(darkBlueColor, ej.pdf.PdfDashStyle.solid),
                top: createBorderSide(darkBlueColor, ej.pdf.PdfDashStyle.solid),
                bottom: createBorderSide(darkBlueColor, ej.pdf.PdfDashStyle.solid)
            }
        };
    }

    // Creates the product details grid containing nested specification tables.
    function createProductDetailsGrid(products) {
        var columnWidths = new Map([[0, 145], [1, 365]]);
        var rows = [
            {
                height: 30,
                cells: [createHeaderCell('Product Information'), createHeaderCell('Technical Specifications')]
            }
        ];
        products.forEach(function (product) {
            rows.push({
                cells: [
                    createProductInformationCell(product),
                    {
                        value: createSpecificationGrid(product.Specifications),
                        style: { padding: { left: 5, right: 5, top: 5, bottom: 5 } }
                    }
                ]
            });
        });
        var grid = new ej.pdf.PdfGrid(2, columnWidths, rows);
        grid.style = {
            padding: { left: 5, right: 5, top: 6, bottom: 6 },
            textProperties: {
                font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 8, ej.pdf.PdfFontStyle.regular),
                color: new ej.pdf.PdfBrush(darkGrayColor)
            },
            border: createProductDetailsBorder()
        };
        return grid;
    }

    // Creates the product information cell text with SKU, price and stock details.
    function createProductInformationCell(product) {
        return {
            value:
                product.ProductName +
                '\n\nSKU: ' + product.SKU +
                '\nCategory: ' + product.Category +
                '\nPrice: $' + product.Price.toLocaleString() +
                '\nStock: ' + product.Units.toString() + ' units' +
                '\nStatus: ' + product.Status,
            style: {
                background: new ej.pdf.PdfBrush(lightBlueColor),
                padding: { left: 8, right: 8, top: 8, bottom: 8 },
                textProperties: {
                    font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 8, ej.pdf.PdfFontStyle.bold),
                    color: new ej.pdf.PdfBrush(darkBlueColor)
                }
            }
        };
    }

    // Creates a nested specification table for a single product.
    function createSpecificationGrid(specifications) {
        var columnWidths = new Map([[0, 125], [1, 210]]);
        var rows = [
            {
                height: 22,
                cells: [createSpecificationHeaderCell('Specification'), createSpecificationHeaderCell('Value')]
            }
        ];
        Object.keys(specifications).forEach(function (key, index) {
            var rowColor = index % 2 === 0 ? lightGrayColor : whiteColor;
            rows.push({
                cells: [
                    {
                        value: key,
                        style: {
                            background: new ej.pdf.PdfBrush(rowColor),
                            padding: { left: 4, right: 4, top: 4, bottom: 4 },
                            textProperties: {
                                font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 7, ej.pdf.PdfFontStyle.bold),
                                color: new ej.pdf.PdfBrush(darkGrayColor)
                            }
                        }
                    },
                    {
                        value: specifications[key],
                        style: {
                            background: new ej.pdf.PdfBrush(rowColor),
                            padding: { left: 4, right: 4, top: 4, bottom: 4 }
                        }
                    }
                ]
            });
        });
        var grid = new ej.pdf.PdfGrid(2, columnWidths, rows);
        grid.style = {
            padding: { left: 4, right: 4, top: 4, bottom: 4 },
            textProperties: {
                font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 7, ej.pdf.PdfFontStyle.regular),
                color: new ej.pdf.PdfBrush(darkGrayColor)
            },
            border: createSpecificationBorder()
        };
        return grid;
    }

    // Creates solid blue borders for the product details table.
    function createProductDetailsBorder() {
        return {
            type: ej.pdf.PdfGridBorderType.Outside | ej.pdf.PdfGridBorderType.InsideHorizontal,
            pen: {
                width: 1,
                left: createBorderSide(primaryBlueColor, ej.pdf.PdfDashStyle.solid),
                right: createBorderSide(primaryBlueColor, ej.pdf.PdfDashStyle.solid),
                top: createBorderSide(primaryBlueColor, ej.pdf.PdfDashStyle.solid),
                bottom: createBorderSide(primaryBlueColor, ej.pdf.PdfDashStyle.solid)
            }
        };
    }

    // Creates dotted gray borders for the nested specification tables.
    function createSpecificationBorder() {
        return {
            type: ej.pdf.PdfGridBorderType.Outside | ej.pdf.PdfGridBorderType.InsideHorizontal | ej.pdf.PdfGridBorderType.InsideVertical,
            pen: {
                width: 0.6,
                left: createBorderSide(borderGrayColor, ej.pdf.PdfDashStyle.dot),
                right: createBorderSide(borderGrayColor, ej.pdf.PdfDashStyle.dot),
                top: createBorderSide(borderGrayColor, ej.pdf.PdfDashStyle.dot),
                bottom: createBorderSide(borderGrayColor, ej.pdf.PdfDashStyle.dot)
            }
        };
    }

    // Creates the summary grid with totals computed from the product list.
    function createSummaryGrid(products) {
        var totalProducts = products.length;
        var totalUnits = products.reduce(function (total, product) {
            return total + product.Units;
        }, 0);
        var lowStockProducts = products.filter(function (product) {
            return product.Status === 'Low Stock';
        }).length;
        var inventoryValue = products.reduce(function (total, product) {
            return total + product.Price * product.Units;
        }, 0);
        var columnWidths = new Map([[0, 127], [1, 127], [2, 127], [3, 127]]);
        var rows = [
            {
                cells: [
                    createSummaryCell('Products', totalProducts.toString(), lightBlueColor, darkBlueColor),
                    createSummaryCell('Available Units', totalUnits.toString(), lightGreenColor, greenColor),
                    createSummaryCell('Low Stock', lowStockProducts.toString(), lightOrangeColor, orangeColor),
                    createSummaryCell('Inventory Value', '$' + inventoryValue.toLocaleString(), lightGrayColor, darkGrayColor)
                ]
            }
        ];
        var grid = new ej.pdf.PdfGrid(4, columnWidths, rows);
        // Summary cards are borderless.
        grid.style = {
            padding: { left: 8, right: 8, top: 12, bottom: 12 },
            border: { type: ej.pdf.PdfGridBorderType.None, pen: { width: 0 } }
        };
        return grid;
    }

    // Creates a single summary card cell with label and value.
    function createSummaryCell(label, value, backgroundColor, textColor) {
        return {
            value: label + '\n\n' + value,
            style: {
                background: new ej.pdf.PdfBrush(backgroundColor),
                padding: { left: 8, right: 8, top: 12, bottom: 12 },
                textProperties: {
                    font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.bold),
                    color: new ej.pdf.PdfBrush(textColor)
                },
                format: createCenterFormat()
            }
        };
    }

    // Creates the low stock products grid with dashed orange borders.
    function createLowStockGrid(products) {
        var lowStockProducts = products.filter(function (product) {
            return product.Status === 'Low Stock';
        });
        var columnWidths = new Map([[0, 90], [1, 180], [2, 100], [3, 70], [4, 70]]);
        var rows = [
            {
                height: 28,
                cells: [
                    createLowStockHeaderCell('Product ID'),
                    createLowStockHeaderCell('Product'),
                    createLowStockHeaderCell('Category'),
                    createLowStockHeaderCell('Units'),
                    createLowStockHeaderCell('Status')
                ]
            }
        ];
        lowStockProducts.forEach(function (product, index) {
            var rowColor = index % 2 === 0 ? whiteColor : lightOrangeColor;
            rows.push({
                cells: [
                    createDataCell(product.ProductID, rowColor),
                    createDataCell(product.ProductName, rowColor),
                    createDataCell(product.Category, rowColor),
                    createDataCell(product.Units.toString(), rowColor, createCenterFormat()),
                    createDataCell(product.Status, rowColor, createCenterFormat())
                ]
            });
        });
        var grid = new ej.pdf.PdfGrid(5, columnWidths, rows);
        grid.style = {
            padding: { left: 5, right: 5, top: 6, bottom: 6 },
            textProperties: {
                font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 8, ej.pdf.PdfFontStyle.regular),
                color: new ej.pdf.PdfBrush(darkGrayColor)
            },
            border: {
                type: ej.pdf.PdfGridBorderType.Outside | ej.pdf.PdfGridBorderType.InsideHorizontal,
                pen: {
                    width: 1,
                    left: createBorderSide(orangeColor, ej.pdf.PdfDashStyle.dash),
                    right: createBorderSide(orangeColor, ej.pdf.PdfDashStyle.dash),
                    top: createBorderSide(orangeColor, ej.pdf.PdfDashStyle.dash),
                    bottom: createBorderSide(orangeColor, ej.pdf.PdfDashStyle.dash)
                }
            }
        };
        return grid;
    }

    // Creates a blue table header cell with white bold text.
    function createHeaderCell(value) {
        return {
            value: value,
            style: {
                background: new ej.pdf.PdfBrush(primaryBlueColor),
                padding: { left: 5, right: 5, top: 7, bottom: 7 },
                textProperties: {
                    font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 8, ej.pdf.PdfFontStyle.bold),
                    color: new ej.pdf.PdfBrush(whiteColor)
                },
                format: createCenterFormat()
            }
        };
    }

    // Creates a dark gray header cell for the nested specification tables.
    function createSpecificationHeaderCell(value) {
        return {
            value: value,
            style: {
                background: new ej.pdf.PdfBrush(darkGrayColor),
                padding: { left: 4, right: 4, top: 5, bottom: 5 },
                textProperties: {
                    font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 7, ej.pdf.PdfFontStyle.bold),
                    color: new ej.pdf.PdfBrush(whiteColor)
                },
                format: createCenterFormat()
            }
        };
    }

    // Creates an orange header cell for the low stock table.
    function createLowStockHeaderCell(value) {
        return {
            value: value,
            style: {
                background: new ej.pdf.PdfBrush(orangeColor),
                padding: { left: 5, right: 5, top: 6, bottom: 6 },
                textProperties: {
                    font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 8, ej.pdf.PdfFontStyle.bold),
                    color: new ej.pdf.PdfBrush(whiteColor)
                },
                format: createCenterFormat()
            }
        };
    }

    // Creates a plain data cell with the given background color.
    function createDataCell(value, backgroundColor, format) {
        return {
            value: value,
            style: {
                background: new ej.pdf.PdfBrush(backgroundColor),
                padding: { left: 5, right: 5, top: 6, bottom: 6 },
                format: format
            }
        };
    }

    // Creates a status cell colored green for in stock and red otherwise.
    function createStatusCell(status) {
        var isInStock = status === 'In Stock';
        return {
            value: status,
            style: {
                background: new ej.pdf.PdfBrush(isInStock ? lightGreenColor : lightRedColor),
                padding: { left: 5, right: 5, top: 6, bottom: 6 },
                textProperties: {
                    font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 8, ej.pdf.PdfFontStyle.bold),
                    color: new ej.pdf.PdfBrush(isInStock ? greenColor : redColor)
                },
                format: createCenterFormat()
            }
        };
    }

    // Creates a single border side with color and dash style.
    function createBorderSide(color, style) {
        return { color: color, style: style };
    }

    // Creates a centered text alignment format.
    function createCenterFormat() {
        return new ej.pdf.PdfStringFormat(ej.pdf.PdfTextAlignment.center, ej.pdf.PdfVerticalAlignment.middle);
    }

    // Creates a right text alignment format.
    function createRightFormat() {
        return new ej.pdf.PdfStringFormat(ej.pdf.PdfTextAlignment.right, ej.pdf.PdfVerticalAlignment.middle);
    }
};