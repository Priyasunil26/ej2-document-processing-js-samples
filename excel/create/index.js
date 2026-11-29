ej.base.enableRipple(window.ripple)

    var ACCENT = '0070C0';
    var LIGHT_BAND = 'DEEAF6';
    var GRAY_TEXT = '595959';
    var IMAGE_URL = 'https://document.syncfusion.com/content/excel-resources/AdventureCycle.jpg';

    /**
     * Thin border edge in the accent color.
     */
    function thinEdge() {
        return { style: ej.xlsx.BorderStyle.Thin, color: { rgb: 'B4C6E7' } };
    }

    /**
     * A box border (all four edges) used by the expense table cells.
     */
    function boxBorder() {
        return { left: thinEdge(), right: thinEdge(), top: thinEdge(), bottom: thinEdge() };
    }

    /**
     * Fetch the sample image as raw bytes for embedding into the workbook.
     */
    function fetchImageBytes(url) {
        return fetch(url, { cache: 'no-cache' }).then(function (response) {
            if (!response.ok) {
                throw new Error('Failed to load ' + url + ': ' + response.status + ' ' + response.statusText);
            }
            return response.arrayBuffer();
        }).then(function (buffer) {
            return new Uint8Array(buffer);
        });
    }

    function downloadWorkbook(bytes) {
        var blob = new Blob([bytes], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        var objectUrl = URL.createObjectURL(blob);
        var link = document.createElement('a');
        link.href = objectUrl;
        link.download = 'GettingStarted.xlsx';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.setTimeout(function () {
            URL.revokeObjectURL(objectUrl);
        }, 1000);
    }

    var button = new ej.buttons.Button();
    button.appendTo('#gettingstartedbtn');
    button.element.onclick = function () {
        fetchImageBytes(IMAGE_URL).then(function (imageBytes) {
            var workbook = ej.xlsx.Workbook.create();
            var sheet = workbook.activeSheet;
            sheet.isGridLinesVisible = false;

            sheet.setColumnWidth(1, 30);
            sheet.setColumnWidth(2, 30);
            sheet.setColumnWidth(3, 30);
            sheet.setColumnWidth(4, 30);
            sheet.setRowHeight(2, 40);
            sheet.setRowHeight(9, 24);

            sheet.range('A2:D2').merge();
            sheet.cell('A2').value = 'EXPENSE REPORT';
            sheet.cell('A2').style = {
                font: { name: 'Verdana', bold: true, size: 28, color: { rgb: ACCENT } },
                alignment: { horizontal: 'center', vertical: 'center' }
            };

            sheet.addImage(imageBytes, 4, 3, 223, 72);

            sheet.cell('A4').value = 'Employee';
            sheet.cell('B4').value = 'Roger Federer';
            sheet.cell('A5').value = 'Department';
            sheet.cell('B5').value = 'Administration';
            for (var row4 = 4; row4 <= 7; row4++) {
                for (var col4 = 1; col4 <= 2; col4++) {
                    sheet.cell(row4, col4).style = {
                        font: { name: 'Verdana', bold: col4 === 1, size: 11, color: { rgb: col4 === 1 ? GRAY_TEXT : '404040' } },
                        fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: LIGHT_BAND } },
                        alignment: { horizontal: col4 === 1 ? 'left' : 'right', vertical: 'center' }
                    };
                }
            }

            sheet.cell('A6').value = 'Week Ending';
            sheet.cell('B6').dateTime = new Date(2012, 9, 20);
            sheet.cell('B6').numberFormat = 'm/d/yyyy';

            sheet.cell('A7').value = 'Mileage Rate';
            sheet.cell('B7').number = 0.70;
            sheet.cell('B7').numberFormat = '$#,##0.00';

            for (var row5 = 9; row5 <= 20; row5++) {
                var banded = row5 > 9 && (row5 - 9) % 2 === 0;
                for (var col5 = 1; col5 <= 4; col5++) {
                    sheet.cell(row5, col5).style = {
                        font: { name: 'Verdana', size: 11, color: { rgb: GRAY_TEXT } },
                        fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: banded ? 'F2F7FC' : 'FFFFFF' } },
                        border: boxBorder(),
                        alignment: { horizontal: col5 === 1 ? 'left' : 'right', vertical: 'center' }
                    };
                }
            }

            sheet.cell('A9').value = 'Expenses';
            sheet.cell('B9').value = 'Day 1';
            sheet.cell('C9').value = 'Day 2';
            sheet.cell('D9').value = 'Day 3';
            for (var col6 = 1; col6 <= 4; col6++) {
                sheet.cell(9, col6).style = {
                    font: { name: 'Verdana', bold: true, size: 11, color: { rgb: 'FFFFFF' } },
                    fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: ACCENT } },
                    border: boxBorder(),
                    alignment: { horizontal: col6 === 1 ? 'left' : 'right', vertical: 'center' }
                };
            }

            var labels = ['Miles Driven', 'Miles Reimbursement', 'Parking and Tolls', 'Auto Rental',
                'Lodging', 'Breakfast', 'Lunch', 'Dinner', 'Snacks', 'Others', 'Total'];
            for (var i4 = 0; i4 < labels.length; i4++) {
                sheet.cell(10 + i4, 1).value = labels[i4];
            }

            sheet.cell('B10').number = 100;
            sheet.cell('B11').formula = '=(B7*B10)';
            var day1 = [0, 0, 0, 9, 12, 13, 9.5, 0];
            for (var i5 = 0; i5 < day1.length; i5++) {
                sheet.cell(12 + i5, 2).number = day1[i5];
            }
            sheet.cell('B20').formula = '=SUM(B11:B19)';
            for (var row6 = 11; row6 <= 20; row6++) {
                sheet.cell(row6, 2).numberFormat = '$#,##0.00';
            }

            sheet.cell('C10').number = 145;
            sheet.cell('C11').formula = '=(B7*C10)';
            var day2 = [15, 0, 45, 9, 12, 15, 7, 0];
            for (var i6 = 0; i6 < day2.length; i6++) {
                sheet.cell(12 + i6, 3).number = day2[i6];
            }
            sheet.cell('C20').formula = '=SUM(C11:C19)';
            for (var row7 = 11; row7 <= 20; row7++) {
                sheet.cell(row7, 3).numberFormat = '$#,##0.00';
            }

            sheet.cell('D10').number = 113;
            sheet.cell('D11').formula = '=(B7*D10)';
            var day3 = [17, 8, 45, 7, 11, 16, 7, 5];
            for (var i7 = 0; i7 < day3.length; i7++) {
                sheet.cell(12 + i7, 4).number = day3[i7];
            }
            sheet.cell('D20').formula = '=SUM(D11:D19)';
            for (var row8 = 11; row8 <= 20; row8++) {
                sheet.cell(row8, 4).numberFormat = '$#,##0.00';
            }

            sheet.cell(20, 1).value = 'Total';
            for (var col7 = 1; col7 <= 4; col7++) {
                sheet.cell(20, col7).style = {
                    font: { name: 'Verdana', bold: true, size: 11, color: { rgb: 'FFFFFF' } },
                    fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: ACCENT } },
                    border: {
                        left: { style: ej.xlsx.BorderStyle.Thin, color: { rgb: ACCENT } },
                        right: { style: ej.xlsx.BorderStyle.Thin, color: { rgb: ACCENT } },
                        top: { style: ej.xlsx.BorderStyle.Medium, color: { rgb: ACCENT } },
                        bottom: { style: ej.xlsx.BorderStyle.Medium, color: { rgb: ACCENT } }
                    },
                    alignment: { horizontal: col7 === 1 ? 'left' : 'right', vertical: 'center' }
                };
            }

            return workbook.save();
        }).then(downloadWorkbook).catch(function (error) {
            console.error('Failed to generate the Excel workbook:', error);
            var status = document.getElementById('download-status');
            if (status) {
                status.textContent = 'The workbook could not be generated. Check the browser console for details.';
            }
        });
    };

