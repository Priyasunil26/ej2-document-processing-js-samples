ej.base.enableRipple(window.ripple)

    var TEMPLATE_URL = 'https://document.syncfusion.com/content/excel-resources/cftemplate.xlsx';

    /**
     * Fetch the template workbook bytes.
     */
    function fetchTemplateBytes(url) {
        return fetch(url, { cache: 'no-cache' }).then(function (response) {
            if (!response.ok) {
                throw new Error('Failed to load ' + url + ': ' + response.status + ' ' + response.statusText);
            }
            return response.arrayBuffer();
        }).then(function (buffer) {
            return new Uint8Array(buffer);
        });
    }

    /**
     * Download the saved workbook bytes as ConditionalFormatting.xlsx.
     */
    function downloadWorkbook(bytes) {
        var blob = new Blob([bytes.slice().buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
        });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'ConditionalFormatting.xlsx';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(a.href);
    }

    var button = new ej.buttons.Button();
    button.appendTo('#conditionalformattingbtn');
    button.element.onclick = function () {
        // Open the existing CF template instead of creating a blank workbook.
        fetchTemplateBytes(TEMPLATE_URL).then(function (templateBytes) {
            return ej.xlsx.Workbook.open(templateBytes);
        }).then(function (workbook) {
            var sheet = workbook.sheet(0);

            // C6:C45 — data bar (value hidden) + four-rating icon set (icons only).
            // Matches Core sample: Lowest/Highest only for bar; 4Rating defaults to 50%/75%.
            var dataBarRule = sheet.conditionalFormats.add('C6:C45');
            dataBarRule.type = 'dataBar';
            if (dataBarRule.dataBar) {
                dataBarRule.dataBar.minPoint = { type: 'lowestValue', value: '0' };
                dataBarRule.dataBar.maxPoint = { type: 'highestValue', value: '0' };
                dataBarRule.dataBar.barColor = { rgb: '9CD0F3' };
                // Core x14: minLength=0 maxLength=100 (ej2 default is 10/90 — bars look shorter).
                dataBarRule.dataBar.minLength = 0;
                dataBarRule.dataBar.maxLength = 100;
                dataBarRule.dataBar.showValue = false;
            }

            var ratingRule = sheet.conditionalFormats.add('C6:C45');
            ratingRule.type = 'iconSet';
            if (ratingRule.iconSet) {
                ratingRule.iconSet.iconSetType = '4Rating';
                // Core sets criteria[0]=Lowest, [1]=Highest; engine fills remaining as 50%/75%.
                // ej2-xlsx requires 4 criteria for 4Rating — use Core's resulting thresholds.
                ratingRule.iconSet.iconCriteria = [
                    { type: 'lowestValue', value: '0' },
                    { type: 'highestValue', value: '0' },
                    { type: 'percent', value: '50' },
                    { type: 'percent', value: '75' }
                ];
                ratingRule.iconSet.showValue = false;
            }

            // E6:E45 — three-symbol icon set (icons only).
            // Core sets Lowest + Highest; resulting CF uses min, max, percent 67.
            // 3Symbols requires exactly 3 iconCriteria thresholds in ej2-xlsx.
            var symbolsRule = sheet.conditionalFormats.add('E6:E45');
            symbolsRule.type = 'iconSet';
            if (symbolsRule.iconSet) {
                symbolsRule.iconSet.iconSetType = '3Symbols';
                symbolsRule.iconSet.iconCriteria = [
                    { type: 'lowestValue', value: '0' },
                    { type: 'highestValue', value: '0' },
                    { type: 'percent', value: '67' }
                ];
                symbolsRule.iconSet.showValue = false;
            }

            // E6:E45 — data bar with negative-value settings (value hidden).
            // Core x14 (Core_ConditionalFormatting.xlsx): border=1, gradient=1, direction=context,
            // negativeBarColorSameAsPositive=0, negativeBarBorderColorSameAsPositive=0,
            // axisPosition=middle, autoMin/autoMax, YellowGreen fill, WhiteSmoke borders,
            // Pink neg fill, Yellow axis.
            var negativeDataBarRule = sheet.conditionalFormats.add('E6:E45');
            negativeDataBarRule.type = 'dataBar';
            if (negativeDataBarRule.dataBar) {
                negativeDataBarRule.dataBar.minPoint = { type: 'autoMin', value: '0' };
                negativeDataBarRule.dataBar.maxPoint = { type: 'autoMax', value: '0' };
                negativeDataBarRule.dataBar.barColor = { rgb: '9ACD32' }; // YellowGreen
                negativeDataBarRule.dataBar.borderColor = { rgb: 'F5F5F5' }; // WhiteSmoke
                negativeDataBarRule.dataBar.negativeFillColor = { rgb: 'FFC0CB' }; // Pink
                negativeDataBarRule.dataBar.negativeBorderColor = { rgb: 'F5F5F5' }; // WhiteSmoke
                negativeDataBarRule.dataBar.barAxisColor = { rgb: 'FFFF00' }; // Yellow
                negativeDataBarRule.dataBar.hasBorder = true;
                negativeDataBarRule.dataBar.negativeBarColorSameAsPositive = false;
                negativeDataBarRule.dataBar.negativeBarBorderColorSameAsPositive = false;
                negativeDataBarRule.dataBar.dataBarDirection = 'context';
                negativeDataBarRule.dataBar.dataBarAxisPosition = 'middle';
                negativeDataBarRule.dataBar.gradient = true;
                // Core x14: minLength=0 maxLength=100 (ej2 default 10/90 shortens bars).
                negativeDataBarRule.dataBar.minLength = 0;
                negativeDataBarRule.dataBar.maxLength = 100;
                negativeDataBarRule.dataBar.showValue = false;
            }

            // D6:D45 — duplicate values highlighted in light red.
            var duplicateRule = sheet.conditionalFormats.add('D6:D45');
            duplicateRule.type = 'duplicateValues';
            duplicateRule.format = {
                fill: { type: 'pattern', patternType: 'solid', bgColor: { rgb: 'FFC7CE' } }
            };

            // Second sheet — bottom-10 and below-average rules.
            sheet = workbook.sheet(1);

            var bottomRule = sheet.conditionalFormats.add('N6:N35');
            bottomRule.type = 'top10';
            bottomRule.rank = 10;
            bottomRule.bottom = true;
            bottomRule.format = {
                fill: { type: 'pattern', patternType: 'solid', bgColor: { rgb: '339966' } }
            };

            var belowAverageRule = sheet.conditionalFormats.add('M6:M35');
            belowAverageRule.type = 'aboveAverage';
            belowAverageRule.aboveAverage = false;
            belowAverageRule.format = {
                font: { color: { rgb: 'FFFFFF' } },
                fill: { type: 'pattern', patternType: 'solid', bgColor: { rgb: 'A63B26' } }
            };

            return workbook.save();
        }).then(function (bytes) {
            downloadWorkbook(bytes);
        });
    };

