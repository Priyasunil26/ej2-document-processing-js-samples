ej.base.enableRipple(window.ripple)

    var ACCENT = '395D94';
    var REPORT_FILL = 'C6D7EF';
    var NOTE_FILL = 'E7EBF7';
    var EMPLOYEE_IMAGE_URL = 'https://document.syncfusion.com/content/excel-resources/EMPID1.png';

    /**
     * Fetch the employee image bytes that are embedded in the workbook.
     */
    function fetchImageBytes(url) {
        return fetch(url, { cache: 'no-cache' }).then(function (response) {
            if (!response.ok) {
                throw new Error('Failed to load employee image: ' + response.status + ' ' + response.statusText);
            }
            return response.arrayBuffer();
        }).then(function (buffer) {
            return new Uint8Array(buffer);
        });
    }

    function mediumEdge() {
        return { style: ej.xlsx.BorderStyle.Medium, color: { rgb: '000000' } };
    }

    function boxBorder() {
        return { left: mediumEdge(), right: mediumEdge(), top: mediumEdge(), bottom: mediumEdge() };
    }

    function solidFill(rgb) {
        return { type: 'pattern', patternType: 'solid', fgColor: { rgb: rgb } };
    }

    function downloadWorkbook(bytes) {
        var blob = new Blob([bytes.slice().buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'FormatCells.xlsx';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    }

    var button = new ej.buttons.Button();
    button.appendTo('#formatcellsbtn');
    button.element.onclick = function () {
        var errorMessage = document.getElementById('formatcells-error');
        errorMessage.style.display = 'none';
        errorMessage.textContent = '';

        fetchImageBytes(EMPLOYEE_IMAGE_URL).then(function (imageBytes) {
            var workbook = ej.xlsx.Workbook.create();
            var sheet = workbook.activeSheet;
            sheet.isGridLinesVisible = false;

            sheet.setColumnWidth(1, 2.29);
            sheet.setColumnWidth(2, 1);
            sheet.setColumnWidth(3, 1);
            sheet.setColumnWidth(4, 15);
            sheet.setColumnWidth(5, 5);
            sheet.setColumnWidth(8, 25);
            sheet.setColumnWidth(10, 2.29);
            sheet.setRowHeight(3, 30);
            sheet.setRowHeight(27, 66);

            var row, column;
            for (row = 9; row <= 29; row++) {
                for (column = 2; column <= 9; column++) {
                    sheet.cell(row, column).style = { fill: solidFill(REPORT_FILL) };
                }
            }
            for (row = 7; row <= 30; row++) {
                sheet.cell(row, 1).style = { fill: solidFill(ACCENT) };
                sheet.cell(row, 10).style = { fill: solidFill(ACCENT) };
            }
            for (column = 1; column <= 10; column++) {
                sheet.cell(30, column).style = { fill: solidFill(ACCENT) };
            }

            // Title with rich text formatting.
            sheet.range('D3:F3').merge();
            sheet.cell('D3').text = 'Employee Report';
            sheet.cell('D3').style = {
                alignment: { horizontal: 'center', vertical: 'center' },
                font: { name: 'Arial', bold: true, italic: true, size: 16, color: { rgb: '822E1B' }, underline: 'double' }
            };
            var titleFont = workbook.createFont();
            titleFont.name = 'Arial';
            titleFont.size = 16;
            titleFont.bold = true;
            titleFont.italic = true;
            titleFont.color = { rgb: '822E1B' };
            titleFont.underline = 'double';
            sheet.cell('D3').richText.characters(0, 14).font = titleFont;

            // Employee name banner.
            sheet.range('B7:J8').merge();
            sheet.cell('B7').text = 'Antony Jose';
            sheet.cell('B7').style = {
                font: { name: 'Arial', size: 12, bold: true, color: { rgb: 'FFFFFF' } },
                fill: solidFill(ACCENT),
                alignment: { horizontal: 'left', vertical: 'center', indent: 6, readingOrder: 1 }
            };

            // Employee photo.
            sheet.range('C10:D17').merge();
            sheet.addImage(imageBytes, 10, 3, 90, 120);

            var labels = ['Name', 'Title', 'Birth Date', 'Hire date', 'Home phone', 'Extension', 'Home address', 'Salary'];
            var values = ['Antony Jose', 'Sales Manager', '', '', '(206) 555-3412', '', '722 Moss Bay Blvd', ''];
            for (var i = 0; i < labels.length; i++) {
                var labelRow = 10 + i * 2;
                sheet.cell(labelRow, 6).text = labels[i];
                sheet.cell(labelRow, 8).text = values[i];
                sheet.cell(labelRow, 6).style = {
                    font: { name: 'Arial', size: 10, bold: true, color: { rgb: '404040' } },
                    alignment: { horizontal: 'right', vertical: 'center' },
                    fill: solidFill(REPORT_FILL)
                };
                sheet.cell(labelRow, 8).style = {
                    fill: solidFill(REPORT_FILL),
                    alignment: { horizontal: 'left', vertical: 'center' },
                    border: boxBorder()
                };
            }

            sheet.cell('H20').number = 3355;
            sheet.cell('H14').text = '03/08/1963';
            sheet.cell('H16').text = '04/01/1992';
            sheet.cell('H24').text = '$5,000';

            // Wrapped biography text.
            sheet.range('F27:H28').merge();
            sheet.cell('F27').text = 'Antony Jose graduated from St. Andrews University, Scotland, with a BSC degree in 1976. Upon joining the company as a sales representative in 1992, he spent 6 months in an orientation program at the Seattle office and then returned to his permanent post in London. He was promoted to sales manager in March 1993.';
            sheet.cell('F27').style = {
                font: { name: 'Arial', size: 9, color: { rgb: '404040' } },
                fill: solidFill(NOTE_FILL),
                alignment: { horizontal: 'left', vertical: 'center', wrapText: true }
            };

            return workbook.save();
        }).then(function (bytes) {
            downloadWorkbook(bytes);
        }).catch(function (error) {
            errorMessage.textContent = error instanceof Error ? error.message : 'Unable to generate the Excel workbook.';
            errorMessage.style.display = 'inline';
            console.error('Failed to generate the Format Cells workbook.', error);
        });
    };

