ej.base.enableRipple(window.ripple)

    var imageUrl = 'https://document.syncfusion.com/content/word-resources/Image.png';
    var button = new ej.buttons.Button();
    button.appendTo('#wordImageInsertionBtn');
    button.element.onclick = function () {
        fetch(imageUrl, { cache: 'no-cache' }).then(function (res) {
            if (!res.ok) {
                throw new Error('Failed to fetch ' + imageUrl + ': ' + res.status + ' ' + res.statusText);
            }
            return res.arrayBuffer();
        }).then(function (buf) {
            var imageBytes = new Uint8Array(buf);
            var doc = ej.docx.WordDocument.create();
            var section = doc.sections[0];
            var paragraph = section.paragraphs[0];
            paragraph.appendText('This paragraph has picture. ');

            var picture = paragraph.appendImage(imageBytes);
            picture.textWrappingStyle = ej.docx.TextWrappingStyle.Square;
            picture.horizontalOrigin = ej.docx.HorizontalOrigin.Page;
            picture.verticalOrigin = ej.docx.VerticalOrigin.Paragraph;
            picture.width = 150;
            picture.height = 100;
            picture.horizontalPosition = 200;
            picture.verticalPosition = 150;
            picture.lockAspectRatio = true;
            picture.name = 'PictureName';
            picture.horizontalAlignment = ej.docx.HorizontalAlignment.Center;
            picture.verticalAlignment = ej.docx.VerticalAlignment.Bottom;
            picture.rotation = 45;

            doc.save('ImageInsertion.docx');
        }).catch(function (err) {
            console.error('Generate DOCX failed:', err);
        });
    };

