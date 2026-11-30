this.default = function () {
	// Draw the shapes document when the button is clicked.
	var button = new ej.buttons.Button({}, '#shapebtn');
	button.element.onclick = function () {
		var doc = new ej.pdf.PdfDocument();
		var page = doc.addPage();
		var g = page.graphics;
		var headerFont = new ej.pdf.PdfStandardFont(ej.pdf.PdfFontFamily.helvetica, 14, ej.pdf.PdfFontStyle.bold);
		var darkBlueBrush = new ej.pdf.PdfBrush({ r: 0, g: 0, b: 139 });
		var greenBrush = new ej.pdf.PdfBrush({ r: 0, g: 128, b: 0 });
		var brownBrush = new ej.pdf.PdfBrush({ r: 165, g: 42, b: 42 });
		// Brown rounded pen used by the polygon and pie sections.
		var brownPen = new ej.pdf.PdfPen({ r: 165, g: 42, b: 42 }, 10, { lineJoin: ej.pdf.PdfLineJoin.round });
		var pointNum = 16;
		var radius = 100;
		var center = { x: 140, y: 140 };
		// Build the points of a regular 16-sided polygon.
		var polygonPoints = makeRegularPolygon(center.x, center.y, radius, pointNum);
		// Draw a polygon with brown stroke and green fill.
		g.drawString('Polygon', headerFont, { x: 50, y: 0, width: 100, height: 100 }, darkBlueBrush);
		g.drawPolygon(polygonPoints, brownPen, greenBrush);
		// Draw three pie slices forming a circle.
		var pieBounds = { x: 20, y: 280, width: 200, height: 200 };
		g.drawString('Pie shape', headerFont, { x: 50, y: 250, width: 100, height: 100 }, darkBlueBrush);
		g.drawPie(pieBounds, 180, 60, brownPen, greenBrush);
		g.drawPie(pieBounds, 360 - 60, 60, brownPen, greenBrush);
		g.drawPie(pieBounds, 60, 60, brownPen, greenBrush);
		// Draw four arcs forming a circle with alternating colors.
		g.drawString('Arcs', headerFont, { x: 330, y: 0, width: 100, height: 100 }, darkBlueBrush);
		var arcBounds = { x: 310, y: 40, width: 200, height: 200 };
		g.drawArc(arcBounds, 0, 90, new ej.pdf.PdfPen({ r: 165, g: 42, b: 42 }, 11));
		g.drawArc({ x: arcBounds.x - 10, y: arcBounds.y, width: arcBounds.width, height: arcBounds.height }, 90, 90, new ej.pdf.PdfPen({ r: 0, g: 100, b: 0 }, 11));
		g.drawArc({ x: arcBounds.x - 10, y: arcBounds.y - 10, width: arcBounds.width, height: arcBounds.height }, 180, 90, new ej.pdf.PdfPen({ r: 165, g: 42, b: 42 }, 11));
		g.drawArc({ x: arcBounds.x, y: arcBounds.y - 10, width: arcBounds.width, height: arcBounds.height }, 270, 90, new ej.pdf.PdfPen({ r: 0, g: 100, b: 0 }, 11));
		// Draw a simple rectangle.
		var rectBounds = { x: 310, y: 280, width: 200, height: 100 };
		g.drawString('Simple Rectangle', headerFont, { x: 310, y: 255, width: 150, height: 100 }, darkBlueBrush);
		g.drawRectangle(rectBounds, new ej.pdf.PdfPen({ r: 165, g: 42, b: 42 }, 11), greenBrush);
		// Draw ellipses that paginate across exactly two pages.
		g.drawString('Shape with pagination', headerFont, { x: 310, y: 395, width: 200, height: 30 }, darkBlueBrush);
		var layoutFormat = new ej.pdf.PdfLayoutFormat();
		layoutFormat.layout = ej.pdf.PdfLayoutType.paginate;
		layoutFormat.break = ej.pdf.PdfLayoutBreakType.fitPage;
		var brownEllipse = {
			shape: { type: ej.pdf.PdfShapeType.Ellipse, bounds: { x: 300, y: 430, width: 160, height: 1060 } },
			brush: brownBrush,
			layoutFormat: { layoutType: layoutFormat.layout, breakType: layoutFormat.break }
		};
		var greenEllipse = {
			shape: { type: ej.pdf.PdfShapeType.Ellipse, bounds: { x: 320, y: 460, width: 160, height: 1060 } },
			brush: greenBrush,
			layoutFormat: { layoutType: layoutFormat.layout, breakType: layoutFormat.break }
		};
		page.drawShapeElement(brownEllipse);
		page.drawShapeElement(greenEllipse);
		// Draw overlapping transparent rectangles on the last page.
		var page2 = doc.getPage(doc.pageCount - 1);
		var g2 = page2.graphics;
		g2.drawString('Transparent Rectangles', headerFont, { x: 50, y: 80, width: 200, height: 100 }, darkBlueBrush);
		var r = { x: 10, y: 150, width: 100, height: 100 };
		var p = new ej.pdf.PdfPen({ r: 0, g: 0, b: 0 }, 1);
		g2.drawRectangle(r, p, new ej.pdf.PdfBrush({ r: 0, g: 100, b: 0 }));
		r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
		g2.setTransparency(0.7);
		g2.drawRectangle(r, new ej.pdf.PdfPen({ r: 165, g: 42, b: 42 }, 1), new ej.pdf.PdfBrush({ r: 165, g: 42, b: 42 }));
		r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
		g2.setTransparency(0.5);
		g2.drawRectangle(r, p, new ej.pdf.PdfBrush({ r: 0, g: 100, b: 0 }));
		r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
		g2.setTransparency(0.25);
		g2.drawRectangle(r, new ej.pdf.PdfPen({ r: 0, g: 0, b: 255 }, 1), new ej.pdf.PdfBrush({ r: 128, g: 128, b: 128 }));
		r = { x: r.x + 20, y: r.y + 20, width: r.width, height: r.height };
		g2.setTransparency(0.1);
		g2.drawRectangle(r, p, new ej.pdf.PdfBrush({ r: 0, g: 128, b: 0 }));
		// Save the document.
		doc.save('Shapes.pdf');
		doc.destroy();
	};
	// Builds the vertices of a regular polygon centered at the given point.
	function makeRegularPolygon(cx, cy, r, pointNum) {
		var pts = [];
		var f = (360.0 / pointNum) * Math.PI / 180.0;
		for (var i = 0; i < pointNum; i++) {
			var theta = i * f;
			pts.push({ x: Math.cos(theta) * r + cx, y: Math.sin(theta) * r + cy });
		}
		return pts;
	}
};