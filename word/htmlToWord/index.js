ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    var viewBtn = new ej.buttons.Button();
    viewBtn.appendTo('#wordViewTemplateHtmlBtn');
    viewBtn.element.onclick = function () {
        downloadTemplate('https://document.syncfusion.com/content/word-resources/HTMLToWord.html', 'HTMLToWord.html');
    };
    button.appendTo('#wordHtmlToWordBtn');
    button.element.onclick = function () {
        generate().catch(function (err) {
            console.error('Generate DOCX failed:', err);
        });
    };
    function generate() {
        return fetch('https://document.syncfusion.com/content/word-resources/HTMLToWord.html', { cache: 'no-cache' }).then(function (res) {
            if (!res.ok) {
                throw new Error('Failed to fetch input HTML: ' + res.status + ' ' + res.statusText);
            }
            return res.arrayBuffer();
        }).then(function (buffer) {
            var doc = ej.docx.WordDocument.openSync(new Uint8Array(buffer));
            doc.save('HTMLToWord.docx');
        });
    }
    function downloadTemplate(url, fileName) {
        fetch(url, { cache: 'no-cache' }).then(function (res) {
            if (!res.ok) { throw new Error('Failed to fetch ' + url + ': ' + res.status + ' ' + res.statusText); }
            return res.blob();
        }).then(function (blob) {
            var objectUrl = URL.createObjectURL(blob);
            var a = document.createElement('a');
            a.href = objectUrl;
            a.download = fileName;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(objectUrl);
        }).catch(function (err) { console.error('View Template failed:', err); });
    }

