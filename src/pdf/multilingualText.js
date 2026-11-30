var FONT_URL = 'https://document.syncfusion.com/content/pdf-resources/';
var languages = [
    {
        name: 'Arabic',
        font: 'noto-sans-arabic-regular.ttf',
        rtl: true,
        text: 'مرحبا بالعالم - نص تجريبي باللغة العربية'
    },
    {
        name: 'Telugu',
        font: 'noto-sans-telugu-regular.ttf',
        rtl: false,
        text: 'హలో ప్రపంచం - తెలుగు భాషలో నమూనా వచనం'
    },
    {
        name: 'Punjabi',
        font: 'noto-sans-gurmukhi-regular.ttf',
        rtl: false,
        text: 'ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ ਦੁਨੀਆਂ - ਪੰਜਾਬੀ ਵਿੱਚ ਨਮੂਨਾ ਟੈਕਸਟ'
    },
    {
        name: 'Urdu',
        font: 'noto-naskh-arabic-regular.ttf',
        rtl: true,
        text: 'ہیلو دنیا - اردو زبان میں نمونہ متن'
    },
    {
        name: 'Kannada',
        font: 'noto-sans-kannada-regular.ttf',
        rtl: false,
        text: 'ನಮಸ್ಕಾರ ಪ್ರಪಂಚ - ಕನ್ನಡದಲ್ಲಿ ಮಾದರಿ ಪಠ್ಯ'
    },
    {
        name: 'Odia',
        font: 'noto-sans-oriya-regular.ttf',
        rtl: false,
        text: 'ନମସ୍କାର ଦୁନିଆ - ଓଡ଼ିଆ ଭାଷାରେ ନମୁନା ପାଠ୍ୟ'
    },
    {
        name: 'Persian',
        font: 'noto-naskh-arabic-regular.ttf',
        rtl: true,
        text: 'سلام دنیا - متن نمونه به زبان فارسی'
    },
    {
        name: 'Malayalam',
        font: 'noto-sans-malayalam-regular.ttf',
        rtl: false,
        text: 'ഹലോ ലോകം - മലയാളത്തിലെ സാമ്പിൾ വാചകം'
    },
    {
        name: 'Hebrew',
        font: 'noto-sans-hebrew-regular.ttf',
        rtl: true,
        text: 'שלום עולם - טקסט לדוגמה בעברית'
    },
    {
        name: 'Hindi',
        font: 'noto-sans-devanagari-regular.ttf',
        rtl: false,
        text: 'नमस्ते दुनिया - हिंदी में नमूना पाठ'
    },
    {
        name: 'Gujarati',
        font: 'noto-sans-gujarati-regular.ttf',
        rtl: false,
        text: 'નમસ્તે દુનિયા - ગુજરાતીમાં નમૂના લખાણ'
    },
    {
        name: 'Thai',
        font: 'noto-sans-thai-regular.ttf',
        rtl: false,
        text: 'สวัสดีชาวโลก - ตัวอย่างข้อความภาษาไทย'
    },
    {
        name: 'Marathi',
        font: 'noto-sans-devanagari-regular.ttf',
        rtl: false,
        text: 'नमस्कार जग - मराठीतील नमुना मजकूर'
    },
    {
        name: 'Tamil',
        font: 'noto-sans-tamil-regular.ttf',
        rtl: false,
        text: 'வணக்கம் உலகம் - தமிழில் மாதிரி உரை'
    },
    {
        name: 'Khmer',
        font: 'noto-sans-khmer-regular.ttf',
        rtl: false,
        text: 'សួស្តីពិភពលោក - គំរូអត្ថបទជាភាសាខ្មែរ'
    },
    {
        name: 'Bengali',
        font: 'noto-sans-bengali-regular.ttf',
        rtl: false,
        text: 'হ্যালো বিশ্ব - বাংলা ভাষায় নমুনা পাঠ্য'
    },
    {
        name: 'Sinhala',
        font: 'noto-sans-sinhala-regular.ttf',
        rtl: false,
        text: 'හෙලෝ ලෝකය - සිංහලෙන් ආදර්ශ පාඨය'
    },
    {
        name: 'Myanmar',
        font: 'noto-sans-myanmar-regular.ttf',
        rtl: false,
        text: 'မင်္ဂလာပါကမ္ဘာလောက - မြန်မာဘာသာစကား နမူနာစာသား'
    }
];
var pageMargin = 14;
var bodyFontSize = 14;
function renderSinglePage(pdf, fonts) {
    // Add a new page with predefined margins to the PDF document
    var page = pdf.addPage(createPageSettings());
    // Get the graphics context of the created page for drawing operations
    var g = page.graphics;
    // Get the client width of the page
    var pageWidth = g.clientSize.width;
    // Get the client height of the page
    var pageHeight = g.clientSize.height;
    // Define the pen for drawing card borders
    var borderPen = new ej.pdf.PdfPen({ r: 200, g: 210, b: 225 }, 0.8);
    // Define the primary color brush for headings and titles
    var primaryBrush = new ej.pdf.PdfBrush({ r: 15, g: 76, b: 129 });
    // Define the dark brush for body text rendering
    var textBrush = new ej.pdf.PdfBrush({ r: 33, g: 33, b: 33 });
    // Define the muted brush for subtitle and footer text
    var subTitleBrush = new ej.pdf.PdfBrush({ r: 100, g: 110, b: 120 });
    // Define the background brush for language cards
    var cardBgBrush = new ej.pdf.PdfBrush({ r: 247, g: 249, b: 252 });
    // Define the standard bold font for the main document title
    var titleFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 17, ej.pdf.PdfFontStyle.bold);
    // Define the standard font for the subtitle
    var subTitleFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.regular);
    // Define centered alignment format for title and subtitle text
    var centerFormat = new ej.pdf.PdfStringFormat(ej.pdf.PdfTextAlignment.center, ej.pdf.PdfVerticalAlignment.middle);
    // Draw the main document title centered at the top
    g.drawString('Complex Script and Multilingual Text Rendering in PDF', titleFont, { x: 0, y: 4, width: pageWidth, height: 24 }, primaryBrush, centerFormat);
    // Draw the document subtitle below the main title
    g.drawString('Unicode | RTL | Indic | Southeast Asian Scripts', subTitleFont, { x: 0, y: 30, width: pageWidth, height: 18 }, subTitleBrush, centerFormat);
    // Set the number of grid columns
    var numCols = 3;
    // Set the number of grid rows
    var numRows = 6;
    // Set the horizontal gap between cards
    var colGap = 6;
    // Set the vertical gap between cards
    var rowGap = 6;
    // Set the vertical start position for the language grid
    var gridY = 62;
    // Set the height of the interactive form fields
    var fieldHeight = 34;
    // Set the height of the footer section
    var footerHeight = 18;
    // Calculate the vertical position of the footer
    var footerY = pageHeight - footerHeight;
    // Calculate the vertical position for interactive form field controls
    var controlsY = footerY - 14 - fieldHeight;
    // Calculate the vertical position for the section title
    var interactionY = controlsY - 20;
    // Calculate the bottom boundary of the language card grid
    var gridBottom = interactionY - 12;
    // Calculate the width of each card based on available page width and gaps
    var cardWidth = (pageWidth - (colGap * (numCols - 1))) / numCols;
    // Calculate the height of each card to proportionally fill the grid space
    var cardHeight = (gridBottom - gridY - (rowGap * (numRows - 1))) / numRows;
    // Define the bold standard font for language names
    var langTitleFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 11, ej.pdf.PdfFontStyle.bold);
    // Create text format configured for left-to-right complex script text
    var ltrFormat = createTextFormat(false);
    // Create text format configured for right-to-left complex script text
    var rtlFormat = createTextFormat(true);
    // Filter all left-to-right languages
    var ltrLanguages = languages.filter(function (l) { return !l.rtl; });
    // Filter all right-to-left languages
    var rtlLanguages = languages.filter(function (l) { return l.rtl; });
    // Initialize an array to hold the ordered languages for grid layout
    var ordered = [];
    // Populate the ordered list placing LTR languages in columns 1 and 2 and RTL languages in column 3
    for (var r = 0; r < numRows; r++) {
        // Add first left-to-right language for the row
        ordered.push(ltrLanguages[r * 2]);
        // Add second left-to-right language for the row
        ordered.push(ltrLanguages[r * 2 + 1]);
        // Add right-to-left language for the third column if available
        if (r < rtlLanguages.length) {
            ordered.push(rtlLanguages[r]);
        }
    }
    // Iterate through the ordered languages to draw each language card
    ordered.forEach(function (lang, index) {
        if (!lang) {
            return;
        }
        // Calculate current grid row index
        var row = Math.floor(index / numCols);
        // Calculate current grid column index
        var col = index % numCols;
        // Calculate the horizontal position of the card
        var x = col * (cardWidth + colGap);
        // Calculate the vertical position of the card
        var y = gridY + (row * (cardHeight + rowGap));
        // Draw the background rectangle and border for the card
        g.drawRectangle({ x: x, y: y, width: cardWidth, height: cardHeight }, borderPen, cardBgBrush);
        // Draw the language name inside the card
        g.drawString(lang.name, langTitleFont, { x: x + 8, y: y + 6, width: cardWidth - 16, height: 16 }, primaryBrush);
        // Retrieve the TrueType font matching the language from the loaded font cache
        var langFont = fonts.get(lang.font);
        // Draw the multilingual text with complex script and directionality support
        g.drawString(lang.text, langFont, { x: x + 8, y: y + 26, width: cardWidth - 16, height: cardHeight - 28 }, textBrush, lang.rtl ? rtlFormat : ltrFormat);
    });
    // Define the font for the interactive section header
    var sectionTitleFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 10, ej.pdf.PdfFontStyle.bold);
    // Draw the section header for the interactive form fields and annotation
    g.drawString('Interactive Form Fields & FreeText Annotation (Complex Script):', sectionTitleFont, { x: 0, y: interactionY, width: pageWidth, height: 16 }, primaryBrush);
    // Retrieve the Tamil TrueType font for form fields
    var tamilFont = fonts.get('noto-sans-tamil-regular.ttf');
    // Retrieve the Devanagari TrueType font for the annotation
    var hindiFont = fonts.get('noto-sans-devanagari-regular.ttf');
    // Disable default appearance so custom TrueType fonts and colors are respected
    pdf.form.setDefaultAppearance(false);
    // Create an interactive text box field with Tamil script support
    var textBox = new ej.pdf.PdfTextBoxField(page, 'TamilTextBox', { x: 0, y: controlsY, width: cardWidth, height: fieldHeight });
    // Assign initial Tamil text value to the text box
    textBox.text = 'தமிழ் உரைப்பெட்டி';
    // Set the TrueType font supporting Tamil glyphs
    textBox.font = tamilFont;
    // Enable complex script shaping for the text box field
    textBox.complexScript = true;
    // Set the border color of the text box
    textBox.borderColor = { r: 180, g: 190, b: 205 };
    // Add the text box field to the PDF document form collection
    pdf.form.add(textBox);
    // Create an interactive button field with Tamil script support
    var button = new ej.pdf.PdfButtonField(page, 'TamilButton', { x: cardWidth + colGap, y: controlsY, width: cardWidth, height: fieldHeight });
    // Assign Tamil text caption to the button
    button.text = 'தமிழ் பொத்தான்';
    // Set the TrueType font supporting Tamil glyphs
    button.font = tamilFont;
    // Enable complex script shaping for the button field
    button.complexScript = true;
    // Set background color for the button
    button.backColor = { r: 235, g: 242, b: 250 };
    // Set border color for the button
    button.borderColor = { r: 180, g: 190, b: 205 };
    // Add the button field to the PDF document form collection
    pdf.form.add(button);
    // Create a free-text annotation with Hindi Devanagari script support
    var annotation = new ej.pdf.PdfFreeTextAnnotation({ x: (cardWidth + colGap) * 2, y: controlsY, width: cardWidth, height: fieldHeight });
    // Set the Hindi text content for the annotation
    annotation.text = 'नमस्ते मुक्त-पाठ टिप्पणी';
    // Set the TrueType font supporting Devanagari glyphs
    annotation.font = hindiFont;
    // Enable complex script shaping for the free-text annotation
    annotation.complexScript = true;
    // Set border color for the annotation
    annotation.borderColor = { r: 180, g: 190, b: 205 };
    // Enable custom appearance generation for the annotation
    annotation.setAppearance(true);
    // Add the annotation to the page annotations collection
    page.annotations.add(annotation);
    // Define the standard font for the footer note
    var footerFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 9, ej.pdf.PdfFontStyle.regular);
    // Draw the footer note centered at the bottom of the page
    g.drawString('Generated using Syncfusion EJ2 PDF', footerFont, { x: 0, y: footerY, width: pageWidth, height: footerHeight }, subTitleBrush, centerFormat);
}
function createPageSettings() {
    return new ej.pdf.PdfPageSettings({ margins: new ej.pdf.PdfMargins(pageMargin) });
}
function createTextFormat(rtl) {
    var format = new ej.pdf.PdfStringFormat(rtl ? ej.pdf.PdfTextAlignment.right : ej.pdf.PdfTextAlignment.left);
    format.complexScript = true;
    format.lineSpacing = 3;
    if (rtl) {
        format.textDirection = ej.pdf.PdfTextDirection.rightToLeft;
    }
    return format;
}
function fetchAsUint8Array(url) {
    return fetch(url, { cache: 'no-cache' })
        .then(function (res) {
            if (!res.ok) {
                throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText);
            }
            return res.arrayBuffer();
        })
        .then(function (buf) {
            return new Uint8Array(buf);
        });
}
function loadFonts() {
    var uniqueFonts = languages.map(function (language) {
        return language.font;
    }).filter(function (font, index, arr) {
        return arr.indexOf(font) === index;
    });
    return Promise.all(
        uniqueFonts.map(function (font) {
            return fetchAsUint8Array(FONT_URL + font);
        })
    ).then(function (results) {
        var fonts = new Map();
        uniqueFonts.forEach(function (font, index) {
            fonts.set(font, new ej.pdf.PdfTrueTypeFont(results[index], bodyFontSize));
        });
        return fonts;
    });
}
this.default = function () {
    var btn = new ej.buttons.Button();
    btn.appendTo('#normalbtn');
    btn.element.onclick = createPdf;
    this.createPdf = createPdf;
    function createPdf() {
        var button = btn.element;
        button.disabled = true;
        var pdf = null;
        loadFonts()
            .then(function (fonts) {
                pdf = new ej.pdf.PdfDocument();
                renderSinglePage(pdf, fonts);
                pdf.save('MultilingualText.pdf');
            })
            .catch(function (error) {
                console.error(error);
                alert('PDF generation failed: ' + error.message);
            })
            .then(function () {
                if (pdf) {
                    pdf.destroy();
                }
                button.disabled = false;
            });
    }
};
