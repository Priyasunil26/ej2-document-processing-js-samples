/* jshint esversion: 11 */
// Remote media resources used by the 3D, sound and rich media annotations.
var u3dFileUrl = 'https://document.syncfusion.com/content/pdf-resources/threeLevelHierarchy.u3d';
var videoFileUrl = 'https://document.syncfusion.com/content/pdf-resources/Video.mp4';
var soundFileUrl = 'https://document.syncfusion.com/content/pdf-resources/Sound.mp3';
var videoImageUrl = 'https://document.syncfusion.com/content/pdf-resources/richmedia.jpg';
var soundImageUrl = 'https://document.syncfusion.com/content/pdf-resources/richmedia_sound.jpg';

this.default = function () {
	// Wire up the create button.
	var submitElement = document.getElementById('submit');
	if (submitElement) {
		submitElement.addEventListener('click', function (event) {
			event.preventDefault();
			createAndSavePdf();
		});
	}
	// Wire up the flatten button; disabled until a file is chosen.
	var flattenButton = document.getElementById('flatternButton');
	if (flattenButton) {
		flattenButton.setAttribute('aria-disabled', 'true');
		flattenButton.addEventListener('click', function (event) {
			event.preventDefault();
			flattenUploadedPdf();
		});
	}
	// Enable the flatten button when a file is selected and show its name.
	var fileUpload = document.getElementById('file');
	if (fileUpload) {
		fileUpload.addEventListener('change', function () {
			var button = document.getElementById('flatternButton');
			var fileNameDisplay = document.getElementById('fileNameDisplay');
			var enabled = !!(fileUpload.files && fileUpload.files.length > 0);
			if (button) {
				button.disabled = !enabled;
				button.setAttribute('aria-disabled', (!enabled).toString());
			}
			if (fileNameDisplay) {
				fileNameDisplay.textContent = enabled && fileUpload.files ? fileUpload.files[0].name : 'No file chosen';
			}
		});
	}

	// Creates the note host element used to display validation messages.
	function ensureNoteHost() {
		var host = document.getElementById('noteMessage');
		if (!host) {
			host = document.createElement('div');
			host.id = 'noteMessage';
			host.style.display = 'none';
			host.style.color = '#b00020';
			host.style.fontWeight = '600';
			host.style.margin = '8px 0';
			host.setAttribute('role', 'alert');
			host.setAttribute('aria-live', 'assertive');
			var controlSection = document.querySelector('.control-section') || document.body;
			controlSection.insertBefore(host, controlSection.firstChild);
		}
		return host;
	}

	// Shows a note message to the user.
	function showNote(message) {
		var noteElement = ensureNoteHost();
		noteElement.textContent = message;
		noteElement.style.display = 'block';
	}

	// Hides the note message.
	function hideNote() {
		var noteElement = document.getElementById('noteMessage');
		if (noteElement) {
			noteElement.style.display = 'none';
		}
	}

	// Reads the flatten checkbox state, supporting both plain and ej2 checkboxes.
	function getFlattenCheckboxChecked() {
		var element = document.getElementById('checkboxFlatten');
		if (!element) {
			return false;
		}
		if ('checked' in element) {
			return !!element.checked;
		}
		if (element.ej2_instances && element.ej2_instances[0] && 'checked' in element.ej2_instances[0]) {
			return !!element.ej2_instances[0].checked;
		}
		return false;
	}

	// Loads the media inputs and builds the annotations document.
	async function createAndSavePdf() {
		hideNote();
		// Load all media resources required by the annotations.
		var modelData = await readInputData(u3dFileUrl, 'threeLevelHierarchy.u3d');
		var videoData = await readInputData(videoFileUrl, 'Video.mp4');
		var soundBytes = await readInputData(soundFileUrl, 'Sound.mp3');
		var videoImageData = await readInputData(videoImageUrl, 'richmedia.jpg');
		var soundImageData = await readInputData(soundImageUrl, 'richmedia_sound.jpg');
		var soundData = await createSoundAnnotationData(soundBytes);
		var videoImage = new ej.pdf.PdfBitmap(videoImageData);
		var soundImage = new ej.pdf.PdfBitmap(soundImageData);
		var pdfDocument = new ej.pdf.PdfDocument();
		var font = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 10);
		var blackBrush = new ej.pdf.PdfBrush({ r: 0, g: 0, b: 0 });
		createExistingAnnotationPages(pdfDocument, font, blackBrush);
		createAdvancedAnnotationPage(pdfDocument, font, blackBrush, modelData, videoData, soundBytes, soundData, videoImage, soundImage);
		if (getFlattenCheckboxChecked()) {
			// Flatten via a reload so all created annotations are flattened.
			var data = pdfDocument.save();
			pdfDocument.destroy();
			var loadedDocument = new ej.pdf.PdfDocument(data);
			loadedDocument.flatten = true;
			loadedDocument.save('AnnotationFlatten.pdf');
			loadedDocument.destroy();
		} else {
			pdfDocument.save('Annotation.pdf');
			pdfDocument.destroy();
		}
	}

	// Creates the first page with basic annotation types.
	function createExistingAnnotationPages(pdfDocument, font, brush) {
		var page = pdfDocument.addPage();
		page.graphics.drawString('Annotation with Comments and Reviews', font, { x: 30, y: 10, width: 250, height: 30 }, brush);
		var text = 'Adventure Works Cycles, the fictitious company on which the AdventureWorks ' +
			'sample databases are based, is a large, multinational manufacturing company. ' +
			'The company manufactures and sells metal and composite bicycles to North American, ' +
			'European and Asian commercial markets. While its base operation is located in ' +
			'Washington with 290 employees, several regional sales teams are located throughout ' +
			'their market base.';
		page.graphics.drawString(text, font, { x: 30, y: 40, width: page.graphics.clientSize.width - 60, height: 60 }, brush);
		// Highlight annotation over the paragraph text.
		var textMarkupAnnotation = new ej.pdf.PdfTextMarkupAnnotation('Highlight', { x: 147, y: 63.5, width: 258, height: 10 }, {
			author: 'Annotation',
			opacity: 1,
			subject: 'Comments and Reviews',
			textMarkupType: ej.pdf.PdfTextMarkupAnnotationType.highlight,
			textMarkUpColor: { r: 255, g: 255, b: 0 },
			innerColor: { r: 255, g: 0, b: 0 }
		});
		textMarkupAnnotation.modifiedDate = new Date(2015, 1, 18);
		textMarkupAnnotation.color = { r: 255, g: 255, b: 0 };
		textMarkupAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		// Comment and reply chain on the highlight annotation.
		var userQuery = new ej.pdf.PdfPopupAnnotation({ author: 'John' });
		userQuery.text = 'Can you please change South Asian to Asian?';
		userQuery.modifiedDate = new Date(2015, 1, 18);
		textMarkupAnnotation.comments.add(userQuery);
		var userAnswer = new ej.pdf.PdfPopupAnnotation({ author: 'Smith' });
		userAnswer.text = 'South Asian has changed as Asian';
		userAnswer.modifiedDate = new Date(2015, 1, 18);
		textMarkupAnnotation.comments.add(userAnswer);
		// Review states on the reply annotation.
		var completedReview = new ej.pdf.PdfPopupAnnotation({
			author: 'Smith',
			state: ej.pdf.PdfAnnotationState.completed,
			stateModel: ej.pdf.PdfAnnotationStateModel.review
		});
		completedReview.modifiedDate = new Date(2015, 1, 18);
		userAnswer.reviewHistory.add(completedReview);
		var acceptedReview = new ej.pdf.PdfPopupAnnotation({
			author: 'John',
			state: ej.pdf.PdfAnnotationState.accepted,
			stateModel: ej.pdf.PdfAnnotationStateModel.review
		});
		acceptedReview.modifiedDate = new Date(2015, 1, 18);
		userAnswer.reviewHistory.add(acceptedReview);
		page.annotations.add(textMarkupAnnotation);
		// Circle annotation.
		var circleAnnotation = new ej.pdf.PdfCircleAnnotation({ x: 350, y: 170, width: 80, height: 80 }, {
			innerColor: { r: 255, g: 255, b: 0 },
			color: { r: 255, g: 0, b: 0 },
			author: 'Syncfusion',
			subject: 'CircleAnnotation'
		});
		circleAnnotation.modifiedDate = new Date(2015, 1, 18);
		circleAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		page.annotations.add(circleAnnotation);
		page.graphics.drawString('Circle Annotation', font, { x: 350, y: 130, width: 250, height: 30 }, brush);
		// Ellipse annotation.
		var ellipseAnnotation = new ej.pdf.PdfEllipseAnnotation({ x: 30, y: 150, width: 50, height: 100 }, {
			text: 'Ellipse Annotation',
			color: { r: 255, g: 0, b: 0 },
			innerColor: { r: 255, g: 255, b: 0 }
		});
		ellipseAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		page.annotations.add(ellipseAnnotation);
		page.graphics.drawString('Ellipse Annotation', font, { x: 30, y: 130, width: 250, height: 30 }, brush);
		// Square annotation.
		var squareAnnotation = new ej.pdf.PdfSquareAnnotation({ x: 30, y: 300, width: 80, height: 80 }, {
			text: 'Square Annotation',
			innerColor: { r: 255, g: 0, b: 0 },
			color: { r: 255, g: 255, b: 0 }
		});
		squareAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		page.annotations.add(squareAnnotation);
		page.graphics.drawString('Square Annotation', font, { x: 30, y: 280, width: 250, height: 30 }, brush);
		// Rectangle annotation.
		var rectangleAnnotation = new ej.pdf.PdfRectangleAnnotation({ x: 350, y: 320, width: 100, height: 50 }, {
			text: 'Rectangle Annotation',
			innerColor: { r: 255, g: 0, b: 0 },
			color: { r: 255, g: 255, b: 0 }
		});
		rectangleAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		page.annotations.add(rectangleAnnotation);
		page.graphics.drawString('Rectangle Annotation', font, { x: 350, y: 280, width: 150, height: 30 }, brush);
		// Line annotation.
		var lineAnnotation = new ej.pdf.PdfLineAnnotation({ x: 400, y: 350 }, { x: 550, y: 350 }, {
			text: 'Line Annotation is one of the annotation types.',
			author: 'Syncfusion',
			subject: 'LineAnnotation'
		});
		lineAnnotation.modifiedDate = new Date(2015, 1, 18);
		lineAnnotation.text = 'PdfLineAnnotation';
		lineAnnotation.color = { r: 255, g: 0, b: 0 };
		lineAnnotation.setAppearance(true);
		lineAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		page.annotations.add(lineAnnotation);
		page.graphics.drawString('Line Annotation', font, { x: 400, y: 420, width: 150, height: 30 }, brush);
		// Polygon annotation with custom bounds.
		var polygonAnnotation = new ej.pdf.PdfPolygonAnnotation([
			{ x: 50, y: 298 }, { x: 100, y: 325 }, { x: 200, y: 355 }, { x: 300, y: 230 }, { x: 180, y: 230 }
		], {
			text: 'Polygon Annotation',
			color: { r: 255, g: 0, b: 0 },
			innerColor: { r: 255, g: 182, b: 193 }
		});
		polygonAnnotation.bounds = { x: 30, y: 210, width: 300, height: 200 };
		polygonAnnotation.setAppearance(true);
		polygonAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		page.annotations.add(polygonAnnotation);
		page.graphics.drawString('Polygon Annotation', font, { x: 50, y: 420, width: 150, height: 30 }, brush);
		// Free text annotation with callout lines.
		var freeText = new ej.pdf.PdfFreeTextAnnotation({ x: 405, y: 645, width: 80, height: 30 }, {
			textMarkUpColor: { r: 0, g: 128, b: 0 },
			font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 7),
			text: 'Free Text with Callouts',
			borderColor: { r: 0, g: 0, b: 255 },
			border: new ej.pdf.PdfAnnotationBorder({ width: 0.5 }),
			calloutLines: [{ x: 365, y: 700 }, { x: 379, y: 655 }, { x: 405, y: 655 }]
		});
		freeText.color = { r: 255, g: 255, b: 0 };
		freeText.border = new ej.pdf.PdfAnnotationBorder({ width: 0.5 });
		freeText.flags = ej.pdf.PdfAnnotationFlag.print;
		freeText.setAppearance(true);
		page.annotations.add(freeText);
		page.graphics.drawString('FreeText Annotation', font, { x: 400, y: 610, width: 150, height: 30 }, brush);
		// Ink annotation drawn from a fixed stroke point list.
		var inkAnnotation = new ej.pdf.PdfInkAnnotation({ x: 30, y: 580, width: 300, height: 400 }, createInkPoints());
		inkAnnotation.color = { r: 255, g: 0, b: 0 };
		inkAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		page.annotations.add(inkAnnotation);
		page.graphics.drawString('Ink Annotation', font, { x: 30, y: 610, width: 150, height: 30 }, brush);
		createExistingSecondPage(pdfDocument, font, brush);
	}

	// Creates the second page with markup, cloud, stamp and redaction annotations.
	function createExistingSecondPage(pdfDocument, font, brush) {
		var secondPage = pdfDocument.addPage();
		var markupText = 'This is TextMarkup annotation!!!';
		secondPage.graphics.drawString(markupText, font, { x: 30, y: 70, width: 250, height: 30 }, brush);
		// Strikeout text markup annotation.
		var textMarkupAnnotation = new ej.pdf.PdfTextMarkupAnnotation('Strikeout', { x: 30, y: 70, width: 140, height: 11 }, {
			author: 'Annotation',
			opacity: 1,
			subject: 'pdftextmarkupannotation',
			textMarkUpColor: { r: 255, g: 255, b: 0 },
			textMarkupType: ej.pdf.PdfTextMarkupAnnotationType.strikeOut,
			innerColor: { r: 255, g: 0, b: 0 }
		});
		textMarkupAnnotation.modifiedDate = new Date(2015, 1, 18);
		textMarkupAnnotation.color = { r: 255, g: 255, b: 0 };
		textMarkupAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		secondPage.annotations.add(textMarkupAnnotation);
		secondPage.graphics.drawString('TextMarkup Annotation', font, { x: 30, y: 40, width: 250, height: 30 }, brush);
		// Popup annotation with a rounded border.
		var popupAnnotation = new ej.pdf.PdfPopupAnnotation({ color: { r: 0, g: 128, b: 0 }, open: true });
		popupAnnotation.border.width = 4;
		popupAnnotation.border.hRadius = 20;
		popupAnnotation.border.vRadius = 30;
		popupAnnotation.opacity = 1;
		popupAnnotation.text = 'Popup Annotation';
		popupAnnotation.bounds = { x: 430, y: 70, width: 30, height: 30 };
		popupAnnotation.setAppearance(true);
		popupAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		secondPage.annotations.add(popupAnnotation);
		secondPage.graphics.drawString('Popup Annotation', font, { x: 400, y: 40, width: 150, height: 30 }, brush);
		// Line measurement annotation with inch units.
		var lineMeasurement = new ej.pdf.PdfLineAnnotation({ x: 400, y: 630 }, { x: 550, y: 630 }, {
			author: 'Syncfusion',
			subject: 'LineAnnotation',
			measurementUnit: ej.pdf.PdfMeasurementUnit.inch,
			color: { r: 255, g: 0, b: 0 },
			border: new ej.pdf.PdfAnnotationBorder({ width: 2 })
		});
		lineMeasurement.modifiedDate = new Date(2015, 1, 18);
		lineMeasurement.measure = true;
		lineMeasurement.setAppearance(true);
		lineMeasurement.flags = ej.pdf.PdfAnnotationFlag.print;
		secondPage.annotations.add(lineMeasurement);
		secondPage.graphics.drawString('Line Measurement Annotation', font, { x: 350, y: 130, width: 220, height: 30 }, brush);
		// Free text annotation rotated by 90 degrees.
		var rotatedFreeText = new ej.pdf.PdfFreeTextAnnotation({ x: 80, y: 160, width: 100, height: 50 }, {
			textMarkUpColor: { r: 0, g: 128, b: 0 },
			font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 7),
			text: 'Free Text with Callouts',
			borderColor: { r: 0, g: 0, b: 255 },
			border: new ej.pdf.PdfAnnotationBorder({ width: 0.5 }),
			calloutLines: [{ x: 45, y: 225 }, { x: 60, y: 180 }, { x: 80, y: 180 }]
		});
		rotatedFreeText.flags = ej.pdf.PdfAnnotationFlag.print;
		rotatedFreeText.rotationAngle = ej.pdf.PdfRotationAngle.angle90;
		rotatedFreeText.color = { r: 255, g: 255, b: 0 };
		rotatedFreeText.setAppearance(true);
		secondPage.annotations.add(rotatedFreeText);
		secondPage.graphics.drawString('Rotated FreeText Annotation', font, { x: 40, y: 130, width: 180, height: 30 }, brush);
		// Rectangle annotation with a cloudy border effect.
		var rectangleCloud = new ej.pdf.PdfRectangleAnnotation({ x: 40, y: 430, width: 100, height: 50 }, {
			text: 'Rectangle Cloud Annotation',
			color: { r: 255, g: 0, b: 0 },
			innerColor: { r: 0, g: 0, b: 255 },
			border: new ej.pdf.PdfAnnotationBorder({ width: 1 })
		});
		var rectangleCloudEffect = new ej.pdf.PdfBorderEffect();
		rectangleCloudEffect.intensity = 2;
		rectangleCloudEffect.style = ej.pdf.PdfBorderEffectStyle.cloudy;
		rectangleCloud.borderEffect = rectangleCloudEffect;
		rectangleCloud.border.width = 1;
		rectangleCloud.setAppearance(true);
		rectangleCloud.flags = ej.pdf.PdfAnnotationFlag.print;
		secondPage.annotations.add(rectangleCloud);
		secondPage.graphics.drawString('Rectangle Cloud Annotation', font, { x: 40, y: 390, width: 220, height: 30 }, brush);
		// Circle annotation with a cloudy border effect and opacity.
		var circleCloud = new ej.pdf.PdfCircleAnnotation({ x: 50, y: 620, width: 120, height: 120 }, {
			text: 'Diameter',
			author: 'Syncfusion',
			color: { r: 255, g: 0, b: 0 },
			innerColor: { r: 0, g: 0, b: 255 },
			opacity: 0.9,
			border: new ej.pdf.PdfAnnotationBorder({ width: 2, hRadius: 0, vRadius: 0 })
		});
		circleCloud.borderEffect.style = ej.pdf.PdfBorderEffectStyle.cloudy;
		circleCloud.borderEffect.intensity = 1;
		circleCloud.flags = ej.pdf.PdfAnnotationFlag.print;
		secondPage.annotations.add(circleCloud);
		secondPage.graphics.drawString('Circle Cloud Annotation', font, { x: 50, y: 580, width: 200, height: 30 }, brush);
		// Rubber stamp annotation.
		var rubberStamp = new ej.pdf.PdfRubberStampAnnotation({ x: 355, y: 310, width: 150, height: 50 }, {
			text: 'Rubber Stamp Annotation',
			author: 'Syncfusion',
			color: { r: 255, g: 0, b: 0 }
		});
		rubberStamp.modifiedDate = new Date(2015, 1, 18);
		rubberStamp.flags = ej.pdf.PdfAnnotationFlag.print;
		secondPage.annotations.add(rubberStamp);
		secondPage.graphics.drawString('Rubber Stamp Annotation', font, { x: 350, y: 260, width: 200, height: 30 }, brush);
		// Polygon annotation with a cloudy border effect.
		var polygonCloud = new ej.pdf.PdfPolygonAnnotation([
			{ x: 436, y: 254 }, { x: 491, y: 324 }, { x: 461, y: 374 }, { x: 411, y: 344 },
			{ x: 391, y: 294 }, { x: 431, y: 264 }, { x: 436, y: 254 }
		], {
			text: 'Polygon Cloud Annotation',
			color: { r: 255, g: 0, b: 0 },
			innerColor: { r: 0, g: 0, b: 255 },
			border: new ej.pdf.PdfAnnotationBorder({ width: 1 })
		});
		var polygonCloudEffect = new ej.pdf.PdfBorderEffect();
		polygonCloudEffect.intensity = 2;
		polygonCloudEffect.style = ej.pdf.PdfBorderEffectStyle.cloudy;
		polygonCloud.borderEffect = polygonCloudEffect;
		polygonCloud.setAppearance(true);
		polygonCloud.flags = ej.pdf.PdfAnnotationFlag.print;
		secondPage.annotations.add(polygonCloud);
		secondPage.graphics.drawString('Polygon Cloud Annotation', font, { x: 350, y: 390, width: 200, height: 30 }, brush);
		// Free text annotation with a cloudy border.
		var freeTextCloud = new ej.pdf.PdfFreeTextAnnotation({ x: 320, y: 630, width: 180, height: 80 }, {
			font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 10),
			textMarkUpColor: { r: 40, g: 40, b: 40 },
			borderColor: { r: 255, g: 0, b: 0 },
			opacity: 1,
			border: new ej.pdf.PdfAnnotationBorder({ width: 1 })
		});
		freeTextCloud.color = { r: 0, g: 0, b: 255 };
		freeTextCloud.flags = ej.pdf.PdfAnnotationFlag.print;
		freeTextCloud.borderEffect.style = ej.pdf.PdfBorderEffectStyle.cloudy;
		freeTextCloud.borderEffect.intensity = 1;
		freeTextCloud.setAppearance(true);
		secondPage.annotations.add(freeTextCloud);
		secondPage.graphics.drawString('Free Text Cloud Annotation', font, { x: 340, y: 580, width: 200, height: 30 }, brush);
		// Redaction annotation with repeated overlay text.
		var redactionAnnotation = new ej.pdf.PdfRedactionAnnotation({ x: 30, y: 300, width: 100, height: 50 }, {
			borderColor: { r: 255, g: 0, b: 0 },
			innerColor: { r: 255, g: 165, b: 0 },
			textColor: { r: 0, g: 128, b: 0 },
			text: 'Redaction Annotation',
			font: new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 13),
			overlayText: 'REDACTED',
			repeatText: true,
			textAlignment: ej.pdf.PdfTextAlignment.left
		});
		redactionAnnotation.setAppearance(true);
		redactionAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		secondPage.annotations.add(redactionAnnotation);
		secondPage.graphics.drawString('Redaction Annotation', font, { x: 40, y: 260, width: 150, height: 30 }, brush);
	}

	// Creates the third page with 3D, sound and rich media annotations.
	function createAdvancedAnnotationPage(pdfDocument, font, brush, modelData, videoData, soundBytes, soundData, videoImage, soundImage) {
		var page = pdfDocument.addPage();
		var borderPen = new ej.pdf.PdfPen({ r: 150, g: 150, b: 150 }, 1);
		var whiteBrush = new ej.pdf.PdfBrush({ r: 255, g: 255, b: 255 });
		var lightBrush = new ej.pdf.PdfBrush({ r: 245, g: 245, b: 245 });
		var annotationWidth = 200;
		var annotationHeight = 125;
		// 3D annotation with explicit activation.
		page.graphics.drawString('3D Annotation', font, { x: 30, y: 50, width: 200, height: 20 }, brush);
		page.graphics.drawRectangle({ x: 30, y: 75, width: annotationWidth, height: annotationHeight }, borderPen, lightBrush);
		page.graphics.drawString('Click to activate 3D content', font, { x: 65, y: 125, width: 165, height: 20 }, brush);
		var threeDAnnotation = new ej.pdf.Pdf3DAnnotation({ x: 30, y: 75, width: annotationWidth, height: annotationHeight }, {
			data: modelData,
			type: ej.pdf.Pdf3DAnnotationType.U3D,
			activation: {
				mode: ej.pdf.Pdf3DActivationMode.ExplicitActivation,
				deactivationMode: ej.pdf.Pdf3DDeactivationMode.ExplicitDeactivation,
				showToolbar: true,
				showNavigationPane: true
			}
		});
		threeDAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		page.annotations.add(threeDAnnotation);
		// Sound annotation with decoded PCM audio.
		page.graphics.drawString('Sound Annotation', font, { x: 300, y: 50, width: 200, height: 20 }, brush);
		page.graphics.drawRectangle({ x: 300, y: 75, width: annotationWidth, height: annotationHeight }, borderPen, lightBrush);
		var soundAnnotation = new ej.pdf.PdfSoundAnnotation({ x: 385, y: 95, width: 50, height: 50 }, {
			data: soundData.data,
			rate: soundData.rate,
			channels: soundData.channels,
			bits: soundData.bits,
			encoding: soundData.encoding,
			fileName: soundData.fileName,
			icon: ej.pdf.PdfSoundIcon.Speaker
		});
		soundAnnotation.flags = ej.pdf.PdfAnnotationFlag.print;
		page.annotations.add(soundAnnotation);
		page.graphics.drawString('Click the speaker icon to play audio', font, { x: 320, y: 160, width: 190, height: 20 }, brush);
		// Rich media annotation embedding the video; the appearance is drawn after adding to the page.
		page.graphics.drawString('Rich Media Annotation (Video)', font, { x: 30, y: 230, width: 220, height: 20 }, brush);
		drawPagePoster(page, videoImage, borderPen, whiteBrush, 30, 255, annotationWidth, annotationHeight);
		var videoRichMedia = new ej.pdf.PdfRichMediaAnnotation({ x: 30, y: 255, width: annotationWidth, height: annotationHeight }, videoData, {
			fileName: 'Video.mp4',
			mimeType: 'video/mp4',
			contentType: ej.pdf.PdfRichMediaContentType.Video,
			activationMode: ej.pdf.PdfRichMediaActivationMode.ExplicitActivation,
			deactivationMode: ej.pdf.PdfRichMediaDeactivationMode.ExplicitDeactivation,
			presentationStyle: ej.pdf.PdfRichMediaPresentationStyle.Embedded
		});
		videoRichMedia.flags = ej.pdf.PdfAnnotationFlag.print;
		page.annotations.add(videoRichMedia);
		drawMediaAppearance(videoRichMedia.appearance.normal.graphics, videoImage, borderPen, annotationWidth, annotationHeight);
		// Rich media annotation embedding the sound.
		page.graphics.drawString('Rich Media Annotation (Sound)', font, { x: 300, y: 230, width: 220, height: 20 }, brush);
		drawPagePoster(page, soundImage, borderPen, whiteBrush, 300, 255, annotationWidth, annotationHeight);
		var soundRichMedia = new ej.pdf.PdfRichMediaAnnotation({ x: 300, y: 255, width: annotationWidth, height: annotationHeight }, soundBytes, {
			fileName: 'Sound.mp3',
			mimeType: 'audio/mpeg',
			contentType: ej.pdf.PdfRichMediaContentType.Audio,
			activationMode: ej.pdf.PdfRichMediaActivationMode.ExplicitActivation,
			deactivationMode: ej.pdf.PdfRichMediaDeactivationMode.ExplicitDeactivation,
			presentationStyle: ej.pdf.PdfRichMediaPresentationStyle.Embedded
		});
		soundRichMedia.flags = ej.pdf.PdfAnnotationFlag.print;
		page.annotations.add(soundRichMedia);
		drawMediaAppearance(soundRichMedia.appearance.normal.graphics, soundImage, borderPen, annotationWidth, annotationHeight);
	}

	// Draws a placeholder rectangle with the media poster image on the page.
	function drawPagePoster(page, image, borderPen, backgroundBrush, x, y, width, height) {
		page.graphics.drawRectangle({ x: x, y: y, width: width, height: height }, borderPen, backgroundBrush);
		page.graphics.drawImage(image, { x: x + 10, y: y + 10, width: width - 20, height: height - 20 });
	}

	// Draws the poster image into the normal appearance of a media annotation.
	function drawMediaAppearance(graphics, image, borderPen, width, height) {
		graphics.drawRectangle({ x: 0, y: 0, width: width, height: height }, borderPen, new ej.pdf.PdfBrush({ r: 255, g: 255, b: 255 }));
		graphics.drawImage(image, { x: 10, y: 10, width: width - 20, height: height - 20 });
	}

	// Fetches a binary resource and returns it as raw bytes.
	async function readInputData(fileUrl, fileName) {
		var response = await fetch(fileUrl, { cache: 'no-cache' });
		if (!response.ok) {
			throw new Error('Unable to load ' + fileName + ': ' + response.status + ' ' + response.statusText);
		}
		return new Uint8Array(await response.arrayBuffer());
	}

	// Decodes the MP3 audio into 16-bit PCM data for the sound annotation.
	async function createSoundAnnotationData(mp3Data) {
		var audioContext = new AudioContext();
		var inputBuffer = mp3Data.buffer.slice(mp3Data.byteOffset, mp3Data.byteOffset + mp3Data.byteLength);
		var audioBuffer = await audioContext.decodeAudioData(inputBuffer);
		var numberOfChannels = Math.min(audioBuffer.numberOfChannels, 2);
		var result = {
			data: createPcmData(audioBuffer, numberOfChannels),
			rate: audioBuffer.sampleRate,
			channels: numberOfChannels > 1 ? ej.pdf.PdfSoundChannels.Stereo : ej.pdf.PdfSoundChannels.Mono,
			bits: 16,
			encoding: ej.pdf.PdfSoundEncoding.Signed,
			fileName: 'Sound.raw'
		};
		await audioContext.close();
		return result;
	}

	// Converts an audio buffer into interleaved 16-bit big-endian PCM bytes.
	function createPcmData(audioBuffer, numberOfChannels) {
		var sampleCount = audioBuffer.length;
		var output = new ArrayBuffer(sampleCount * numberOfChannels * 2);
		var view = new DataView(output);
		var channels = [];
		for (var channelIndex = 0; channelIndex < numberOfChannels; channelIndex++) {
			channels.push(audioBuffer.getChannelData(channelIndex));
		}
		var offset = 0;
		for (var sampleIndex = 0; sampleIndex < sampleCount; sampleIndex++) {
			for (var channelIndex2 = 0; channelIndex2 < numberOfChannels; channelIndex2++) {
				var sample = Math.max(-1, Math.min(1, channels[channelIndex2][sampleIndex]));
				var pcmValue = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
				view.setInt16(offset, pcmValue, false);
				offset += 2;
			}
		}
		return new Uint8Array(output);
	}

	// Flattens a user-selected PDF file.
	async function flattenUploadedPdf() {
		hideNote();
		var fileElement = document.getElementById('file');
		if (!fileElement || !fileElement.files || !fileElement.files.length) {
			showNote('Please select a PDF file to flatten.');
			return;
		}
		var file = fileElement.files[0];
		var bytes = new Uint8Array(await file.arrayBuffer());
		var pdfDocument = new ej.pdf.PdfDocument(bytes);
		pdfDocument.flatten = true;
		pdfDocument.save('AnnotationFlatten.pdf');
		pdfDocument.destroy();
	}

	// Returns the stroke points of the ink annotation handwriting.
	function createInkPoints() {
		return [
			{ x: 72.919, y: 136.376 }, { x: 72.264, y: 136.376 }, { x: 62.446, y: 142.922 },
			{ x: 61.137, y: 142.922 }, { x: 55.901, y: 139.649 }, { x: 55.246, y: 138.34 },
			{ x: 54.592, y: 132.449 }, { x: 54.592, y: 127.867 }, { x: 55.901, y: 125.904 },
			{ x: 59.828, y: 121.976 }, { x: 63.101, y: 121.322 }, { x: 65.719, y: 122.631 },
			{ x: 68.992, y: 125.249 }, { x: 70.301, y: 130.485 }, { x: 71.61, y: 133.104 },
			{ x: 72.264, y: 136.376 }, { x: 72.919, y: 140.304 }, { x: 74.883, y: 144.885 },
			{ x: 76.192, y: 150.776 }, { x: 76.192, y: 151.431 }, { x: 76.192, y: 152.085 },
			{ x: 76.192, y: 158.631 }, { x: 76.192, y: 159.94 }, { x: 75.537, y: 155.358 },
			{ x: 74.228, y: 150.122 }, { x: 74.228, y: 146.195 }, { x: 73.574, y: 141.613 },
			{ x: 73.574, y: 137.685 }, { x: 74.228, y: 132.449 }, { x: 74.883, y: 128.522 },
			{ x: 75.537, y: 124.594 }, { x: 76.192, y: 123.285 }, { x: 76.846, y: 122.631 },
			{ x: 80.774, y: 122.631 }, { x: 82.737, y: 123.285 }, { x: 85.355, y: 125.249 },
			{ x: 88.628, y: 129.831 }, { x: 89.283, y: 133.104 }, { x: 89.937, y: 137.031 },
			{ x: 90.592, y: 140.958 }, { x: 89.937, y: 142.267 }, { x: 86.665, y: 141.613 },
			{ x: 85.355, y: 140.304 }, { x: 84.701, y: 138.34 }, { x: 84.701, y: 137.685 },
			{ x: 85.355, y: 137.031 }, { x: 87.974, y: 135.722 }, { x: 90.592, y: 136.376 },
			{ x: 92.555, y: 137.031 }, { x: 96.483, y: 139.649 }, { x: 98.446, y: 140.958 },
			{ x: 101.719, y: 142.922 }, { x: 103.028, y: 142.922 }, { x: 100.41, y: 138.34 },
			{ x: 99.756, y: 134.413 }, { x: 99.101, y: 131.14 }, { x: 99.101, y: 128.522 },
			{ x: 99.756, y: 127.213 }, { x: 101.065, y: 125.904 }, { x: 102.374, y: 123.94 },
			{ x: 103.683, y: 123.94 }, { x: 107.61, y: 125.904 }, { x: 110.228, y: 129.831 },
			{ x: 114.156, y: 135.067 }, { x: 117.428, y: 140.304 }, { x: 119.392, y: 143.576 },
			{ x: 121.356, y: 144.231 }, { x: 122.665, y: 144.231 }, { x: 123.974, y: 142.267 },
			{ x: 126.592, y: 139.649 }, { x: 127.247, y: 140.304 }, { x: 126.592, y: 142.922 },
			{ x: 124.628, y: 143.576 }, { x: 122.01, y: 142.922 }, { x: 118.083, y: 141.613 },
			{ x: 114.81, y: 136.376 }, { x: 114.81, y: 131.14 }, { x: 113.501, y: 127.213 },
			{ x: 114.156, y: 125.904 }, { x: 118.083, y: 125.904 }, { x: 120.701, y: 126.558 },
			{ x: 123.319, y: 130.485 }, { x: 125.283, y: 136.376 }, { x: 125.937, y: 140.304 },
			{ x: 125.937, y: 142.922 }, { x: 126.592, y: 143.576 }, { x: 125.937, y: 135.722 },
			{ x: 125.937, y: 131.794 }, { x: 125.937, y: 131.14 }, { x: 127.247, y: 129.176 },
			{ x: 129.21, y: 127.213 }, { x: 131.828, y: 127.213 }, { x: 134.447, y: 128.522 },
			{ x: 136.41, y: 136.376 }, { x: 139.028, y: 150.122 }, { x: 141.647, y: 162.558 },
			{ x: 140.992, y: 163.213 }, { x: 138.374, y: 160.595 }, { x: 135.756, y: 153.395 },
			{ x: 135.101, y: 148.158 }, { x: 134.447, y: 140.304 }, { x: 134.447, y: 130.485 },
			{ x: 133.792, y: 124.594 }, { x: 133.792, y: 115.431 }, { x: 133.792, y: 110.194 },
			{ x: 133.792, y: 105.612 }, { x: 134.447, y: 105.612 }, { x: 137.065, y: 110.194 },
			{ x: 137.719, y: 116.74 }, { x: 139.028, y: 120.013 }, { x: 139.028, y: 123.94 },
			{ x: 137.719, y: 127.213 }, { x: 135.756, y: 130.485 }, { x: 134.447, y: 130.485 },
			{ x: 133.792, y: 130.485 }, { x: 137.719, y: 131.794 }, { x: 141.647, y: 135.722 },
			{ x: 146.883, y: 142.922 }, { x: 152.774, y: 153.395 }, { x: 153.428, y: 159.286 },
			{ x: 150.156, y: 159.94 }, { x: 147.537, y: 156.667 }, { x: 146.883, y: 148.813 },
			{ x: 146.883, y: 140.958 }, { x: 146.883, y: 134.413 }, { x: 146.883, y: 125.904 },
			{ x: 145.574, y: 118.703 }, { x: 145.574, y: 114.776 }, { x: 145.574, y: 112.158 },
			{ x: 146.228, y: 111.503 }, { x: 147.537, y: 111.503 }, { x: 148.192, y: 112.158 },
			{ x: 150.156, y: 112.812 }, { x: 150.81, y: 113.467 }, { x: 152.119, y: 114.776 },
			{ x: 154.083, y: 117.394 }, { x: 155.392, y: 119.358 }, { x: 156.701, y: 120.667 },
			{ x: 157.356, y: 121.976 }, { x: 156.701, y: 121.322 }, { x: 156.047, y: 120.013 },
			{ x: 155.392, y: 119.358 }, { x: 154.083, y: 117.394 }, { x: 154.083, y: 116.74 },
			{ x: 152.774, y: 114.776 }, { x: 152.119, y: 114.121 }, { x: 150.81, y: 113.467 },
			{ x: 149.501, y: 113.467 }, { x: 147.537, y: 112.158 }, { x: 146.883, y: 112.158 },
			{ x: 145.574, y: 111.503 }, { x: 144.919, y: 112.158 }, { x: 144.265, y: 114.121 },
			{ x: 144.265, y: 115.431 }, { x: 144.265, y: 116.74 }, { x: 144.265, y: 117.394 },
			{ x: 144.265, y: 118.049 }, { x: 144.919, y: 118.703 }, { x: 145.574, y: 120.667 },
			{ x: 146.228, y: 122.631 }, { x: 147.537, y: 123.285 }, { x: 147.537, y: 124.594 },
			{ x: 148.192, y: 125.904 }, { x: 147.537, y: 128.522 }, { x: 147.537, y: 129.176 },
			{ x: 147.537, y: 130.485 }, { x: 147.537, y: 132.449 }, { x: 147.537, y: 134.413 },
			{ x: 147.537, y: 136.376 }, { x: 147.537, y: 138.34 }, { x: 147.537, y: 138.994 },
			{ x: 145.574, y: 138.994 }, { x: 142.956, y: 138.252 }
		];
	}

	// Expose functions for the sample runner environment.
	this.createAndSavePdf = createAndSavePdf;
	this.flattenUploadedPdf = flattenUploadedPdf;
};
