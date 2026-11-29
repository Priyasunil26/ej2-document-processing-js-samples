ej.base.enableRipple(window.ripple)

    var EMPLOYEE_NAMES = [
        'Maria Anders', 'Ana Trujillo', 'Antonio Moreno', 'Thomas Hardy', 'Christina Berglund',
        'Hanna Moos', 'Frederique Citeaux', 'Martin Sommer', 'Laurence Lebihan', 'Elizabeth Lincoln',
        'Victoria Ashworth', 'Patricio Simpson', 'Francisco Chang', 'Yang Wang', 'Pedro Afonso',
        'Elizabeth Brown', 'Steve Rogers', 'Ann Devon', 'Philip Cramer', 'Daniel Tonini',
        'Annette Roulet', 'John Smith', 'Maria Larsson', 'Howard Stark', 'Peter Franken',
        'Aria Cruz', 'Philip Gary', 'Fran Willamson', 'Howard Snyde', 'Mario Pontes'
    ];
    var SUPERVISORS = ['Mary Saveley', 'Liz Nixon', 'Liu Wong', 'Michael Holz'];
    var DAY_STATUSES = ['P', 'L', 'P', 'A', 'P'];
    var REPORT_YEAR = 2019;
    var REPORT_MONTH = 0;
    var LAST_DAY_COLUMN = 38;

    function cellBorder(color) {
        var edge = { style: ej.xlsx.BorderStyle.Medium, color: { rgb: color } };
        return { left: edge, right: edge, top: edge, bottom: edge };
    }

    function columnName(column) {
        var name = '';
        while (column > 0) {
            var remainder = (column - 1) % 26;
            name = String.fromCharCode(65 + remainder) + name;
            column = Math.floor((column - 1) / 26);
        }
        return name;
    }

    function randomItem(items) {
        return items[Math.floor(Math.random() * items.length)];
    }

    function downloadWorkbook(bytes) {
        var blob = new Blob([bytes.slice().buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        var link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = 'AttendanceTracker.xlsx';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
    }

    // Highlight cells that equal the given attendance status.
    function addStatusRule(sheet, status, color) {
        var rule = sheet.conditionalFormats.add('H2:AL31');
        rule.type = 'cellIs';
        rule.operator = 'equal';
        rule.firstFormula = '"' + status + '"';
        rule.format = {
            fill: { type: 'pattern', patternType: 'solid', bgColor: { rgb: color } }
        };
    }

    function addDataBar(sheet, address, color) {
        var rule = sheet.conditionalFormats.add(address);
        rule.type = 'dataBar';
        if (rule.dataBar) {
            rule.dataBar.minPoint = { type: 'lowestValue' };
            rule.dataBar.maxPoint = { type: 'highestValue' };
            rule.dataBar.barColor = { rgb: color };
        }
    }

    function createAttendanceWorkbook() {
        var workbook = ej.xlsx.Workbook.create();
        var sheet = workbook.activeSheet;
        var now = new Date();
        sheet.name = now.toLocaleString('en-US', { month: 'short' }) + '-' + now.getFullYear();

        var column, row;
        for (column = 1; column <= LAST_DAY_COLUMN; column++) {
            sheet.setColumnWidth(column, column <= 2 ? 20 : column <= 7 ? 16 : 4);
        }
        for (row = 1; row <= 31; row++) {
            sheet.setRowHeight(row, row === 1 ? 24 : 20);
        }

        // Header row: summary columns followed by one column per day.
        var headers = [
            'Employee Name', 'Supervisor', 'Present Count', 'Leave Count',
            'Absent Count', 'Unplanned %', 'Planned %'
        ];
        for (column = 1; column <= LAST_DAY_COLUMN; column++) {
            var cell = sheet.cell(1, column);
            if (column <= headers.length) {
                cell.value = headers[column - 1];
            } else if (column === 8) {
                cell.dateTime = new Date(REPORT_YEAR, REPORT_MONTH, 1);
            } else {
                cell.formula = '=' + columnName(column - 1) + '1+1';
            }
            cell.style = {
                font: { bold: true, size: 12, color: { rgb: 'FFFFFF' } },
                fill: { type: 'pattern', patternType: 'solid', fgColor: { rgb: '3A3838' } },
                border: cellBorder('D3D3D3'),
                alignment: {
                    horizontal: column <= 7 ? 'left' : 'center',
                    vertical: 'center',
                    indent: column <= 7 ? 1 : 0
                }
            };
            if (column >= 8) {
                cell.numberFormat = 'd';
            }
        }

        // One row per employee with random daily statuses and summary formulas.
        for (var employeeIndex = 0; employeeIndex < EMPLOYEE_NAMES.length; employeeIndex++) {
            var r = employeeIndex + 2;
            sheet.cell(r, 1).value = EMPLOYEE_NAMES[employeeIndex];
            sheet.cell(r, 2).value = randomItem(SUPERVISORS);
            for (var day = 1; day <= 31; day++) {
                var date = new Date(REPORT_YEAR, REPORT_MONTH, day);
                var weekday = date.getDay();
                sheet.cell(r, day + 7).value = (weekday === 0 || weekday === 6) ? 'WE' : randomItem(DAY_STATUSES);
            }

            sheet.cell(r, 3).formula = '=COUNTIF(H' + r + ':AL' + r + ',"P")';
            sheet.cell(r, 4).formula = '=COUNTIF(H' + r + ':AL' + r + ',"L")';
            sheet.cell(r, 5).formula = '=COUNTIF(H' + r + ':AL' + r + ',"A")';
            sheet.cell(r, 6).formula = '=E' + r + '/(C' + r + '+D' + r + '+E' + r + ')';
            sheet.cell(r, 7).formula = '=D' + r + '/(C' + r + '+D' + r + '+E' + r + ')';
            for (column = 1; column <= LAST_DAY_COLUMN; column++) {
                sheet.cell(r, column).style = {
                    font: { bold: true, size: 12, color: { rgb: '404040' } },
                    border: column <= 7 ? cellBorder('D3D3D3') : cellBorder('FFFFFF'),
                    alignment: {
                        horizontal: column <= 2 ? 'left' : 'center',
                        vertical: 'center',
                        indent: column <= 2 ? 1 : 0
                    }
                };
            }
            sheet.cell(r, 6).numberFormat = '.00 %';
            sheet.cell(r, 7).numberFormat = '.00 %';
        }

        // Drop-down list for the daily status cells.
        var attendanceValidation = sheet.dataValidations.add('H2:AL31');
        attendanceValidation.type = 'list';
        attendanceValidation.listValues = ['P', 'A', 'L', 'WE'];

        // Status colors.
        addStatusRule(sheet, 'L', 'FDA75C');
        addStatusRule(sheet, 'A', 'FF697C');
        addStatusRule(sheet, 'P', '43E979');
        addStatusRule(sheet, 'WE', 'F0F0F0');

        // Data bars for the summary columns.
        addDataBar(sheet, 'C2:C31', '3DF28E');
        addDataBar(sheet, 'D2:D31', 'F24717');
        addDataBar(sheet, 'E2:E31', 'FF0A45');
        addDataBar(sheet, 'F2:F31', '8E8E8E');
        addDataBar(sheet, 'G2:G31', '3888FE');
        return workbook;
    }

    var button = new ej.buttons.Button();
    button.appendTo('#attendancetrackerbtn');
    button.element.onclick = function () {
        var errorMessage = document.getElementById('attendancetracker-error');
        errorMessage.style.display = 'none';
        errorMessage.textContent = '';
        Promise.resolve().then(function () {
            return createAttendanceWorkbook().save();
        }).then(function (bytes) {
            downloadWorkbook(bytes);
        }).catch(function (error) {
            errorMessage.textContent = error instanceof Error ? error.message : 'Unable to generate the attendance workbook.';
            errorMessage.style.display = 'inline';
            console.error('Failed to generate the Attendance Tracker workbook.', error);
        });
    };

