ej.base.enableRipple(window.ripple)

    var button = new ej.buttons.Button();
    button.appendTo('#wordCreateEquationBtn');
    button.element.onclick = function () {
        try {
            generate();
        } catch (err) {
            console.error('Generate DOCX failed:', err);
        }
    };
    function generate() {
        var doc = ej.docx.WordDocument.create();
        var section = doc.lastSection;
        var paragraph = section.body.appendParagraph();
        var textRange = paragraph.appendText('Mathematical equations');
        textRange.characterFormat.fontSize = 28;
        paragraph.paragraphFormat.horizontalAlignment = ej.docx.ParagraphAlignment.Center;
        paragraph.paragraphFormat.afterSpacing = 12;
        paragraph = addParagraph(section, 'This is an expansion of the sum (1+X) to the power of n.');
        createSumToThePowerOfN(doc, paragraph);
        paragraph = addParagraph(section, 'This is a Fourier series for the function of period 2L');
        createFourierSeries(doc, paragraph);
        paragraph = addParagraph(section, 'This is an expansion of triple scalar product');
        createTripleScalarProduct(doc, paragraph);
        paragraph = addParagraph(section, 'This is an expansion of gamma function');
        createGammaFunction(doc, paragraph);
        paragraph = addParagraph(section, 'This is an expansion of vector relation');
        createVectorRelation(doc, paragraph);
        doc.save('MathematicalEquations.docx');
    }
    /** Adds descriptive text and returns a new paragraph for an equation. */
    function addParagraph(section, text) {
        var description = section.body.appendParagraph();
        description.appendText(text);
        description.paragraphFormat.afterSpacing = 12;
        description.paragraphFormat.beforeSpacing = 12;
        var equationParagraph = section.body.appendParagraph();
        equationParagraph.paragraphFormat.afterSpacing = 12;
        return equationParagraph;
    }
    /** Adds a native TextRange to an Office Math equation. */
    function addMathText(document, officeMath, text) {
        var runElement = officeMath.functions.add(ej.officecommon.MathFunctionType.RunElement);
        var run = new ej.docx.TextRange(document);
        runElement.item = run;
        run.text = text;
        return runElement;
    }
    /** Adds a subscript or superscript function. */
    function addMathScript(officeMath, scriptType) {
        var script = officeMath.functions.add(ej.officecommon.MathFunctionType.SubSuperscript);
        script.scriptType = scriptType;
        return script;
    }
    /** Adds an accent equation. */
    function addMathAccent(document, officeMath, accentCharacter, text) {
        var accent = officeMath.functions.add(ej.officecommon.MathFunctionType.Accent);
        accent.accentCharacter = accentCharacter;
        addMathText(document, accent.equation, text);
    }
    /** Creates an expansion of the sum (1 + x) to the power of n. */
    function createSumToThePowerOfN(document, paragraph) {
        var math = paragraph.appendMath();
        var officeMath = math.mathParagraph.maths.add();
        var script = addMathScript(officeMath, ej.officecommon.MathScriptType.Superscript);
        var delimiter = script.equation.functions.add(ej.officecommon.MathFunctionType.Delimiter);
        officeMath = delimiter.equations.add();
        addMathText(document, officeMath, '1+x');
        addMathText(document, script.script, 'n');
        officeMath = math.mathParagraph.maths.add();
        addMathText(document, officeMath, '=1+');
        var fraction = math.mathParagraph.maths
            .add()
            .functions.add(ej.officecommon.MathFunctionType.Fraction);
        addMathText(document, fraction.numerator, 'nx');
        addMathText(document, fraction.denominator, '1!');
        officeMath = math.mathParagraph.maths.add();
        addMathText(document, officeMath, '+');
        fraction = math.mathParagraph.maths
            .add()
            .functions.add(ej.officecommon.MathFunctionType.Fraction);
        addMathText(document, fraction.numerator, 'n');
        var numeratorDelimiter = fraction.numerator.functions.add(ej.officecommon.MathFunctionType.Delimiter);
        addMathText(document, numeratorDelimiter.equations.add(), 'n-1');
        script = fraction.numerator.functions.add(ej.officecommon.MathFunctionType.SubSuperscript);
        script.scriptType = ej.officecommon.MathScriptType.Superscript;
        addMathText(document, script.equation, 'x');
        addMathText(document, script.script, '2');
        addMathText(document, fraction.denominator, '2!');
        addMathText(document, math.mathParagraph.maths.add(), '+...');
    }
    /** Creates a Fourier series equation. */
    function createFourierSeries(document, paragraph) {
        var math = paragraph.appendMath();
        var officeMath = math.mathParagraph.maths.add();
        addMathText(document, officeMath, 'f');
        var delimiter = math.mathParagraph.maths
            .add()
            .functions.add(ej.officecommon.MathFunctionType.Delimiter);
        addMathText(document, delimiter.equations.add(), 'x');
        addMathText(document, math.mathParagraph.maths.add(), '=');
        var script = addMathScript(math.mathParagraph.maths.add(), ej.officecommon.MathScriptType.Subscript);
        addMathText(document, script.equation, 'a');
        addMathText(document, script.script, '0');
        addMathText(document, math.mathParagraph.maths.add(), '+');
        var nArray = math.mathParagraph.maths
            .add()
            .functions.add(ej.officecommon.MathFunctionType.NArray);
        nArray.nArrayCharacter = '∑';
        nArray.hasGrow = true;
        addMathText(document, nArray.subscript, 'n=1');
        addMathText(document, nArray.superscript, '∞');
        delimiter = nArray.equation.functions.add(ej.officecommon.MathFunctionType.Delimiter);
        officeMath = delimiter.equations.add();
        script = addMathScript(officeMath, ej.officecommon.MathScriptType.Subscript);
        addMathText(document, script.equation, 'a');
        addMathText(document, script.script, 'n');
        var mathFunction = officeMath.functions.add(ej.officecommon.MathFunctionType.Function);
        var run = addMathText(document, mathFunction.functionName, 'cos');
        run.mathFormat.style = ej.officecommon.MathStyleType.Regular;
        var fraction = mathFunction.equation.functions.add(ej.officecommon.MathFunctionType.Fraction);
        addMathText(document, fraction.numerator, 'nπx');
        addMathText(document, fraction.denominator, 'L');
        addMathText(document, officeMath, '+');
        script = addMathScript(officeMath, ej.officecommon.MathScriptType.Subscript);
        addMathText(document, script.equation, 'b');
        addMathText(document, script.script, 'n');
        mathFunction = officeMath.functions.add(ej.officecommon.MathFunctionType.Function);
        run = addMathText(document, mathFunction.functionName, 'sin');
        run.mathFormat.style = ej.officecommon.MathStyleType.Regular;
        fraction = mathFunction.equation.functions.add(ej.officecommon.MathFunctionType.Fraction);
        addMathText(document, fraction.numerator, 'nπx');
        addMathText(document, fraction.denominator, 'L');
    }
    /** Creates an expansion of the triple scalar product. */
    function createTripleScalarProduct(document, paragraph) {
        var math = paragraph.appendMath();
        var officeMath = math.mathParagraph.maths.add();
        var run = addMathText(document, officeMath, 'A·B×C');
        run.mathFormat.style = ej.officecommon.MathStyleType.Bold;
        run = addMathText(document, officeMath, '=');
        run.mathFormat.style = ej.officecommon.MathStyleType.Bold;
        run = addMathText(document, officeMath, 'A×B·C');
        run.mathFormat.style = ej.officecommon.MathStyleType.Bold;
        addMathText(document, officeMath, '=');
        var delimiter = officeMath.functions.add(ej.officecommon.MathFunctionType.Delimiter);
        delimiter.beginCharacter = '|';
        delimiter.endCharacter = '|';
        officeMath = delimiter.equations.add();
        var matrix = officeMath.functions.add(ej.officecommon.MathFunctionType.Matrix);
        matrix.columns.add();
        matrix.columns.add();
        matrix.columns.add();
        addMatrixRowValues(document, matrix.rows.add(), 'A');
        addMatrixRowValues(document, matrix.rows.add(), 'B');
        addMatrixRowValues(document, matrix.rows.add(), 'C');
    }
    /** Creates a vector relation equation. */
    function createVectorRelation(document, paragraph) {
        var math = paragraph.appendMath();
        addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'A');
        addMathText(document, math.mathParagraph.maths.add(), '·');
        addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'B');
        addMathText(document, math.mathParagraph.maths.add(), '×');
        addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'C');
        addMathText(document, math.mathParagraph.maths.add(), '=');
        addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'A');
        addMathText(document, math.mathParagraph.maths.add(), '×');
        addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'B');
        addMathText(document, math.mathParagraph.maths.add(), '·');
        addMathAccent(document, math.mathParagraph.maths.add(), '⃗', 'C');
    }
    /** Creates an expansion of the gamma function. */
    function createGammaFunction(document, paragraph) {
        var math = paragraph.appendMath();
        var run = addMathText(document, math.mathParagraph.maths.add(), 'Γ');
        run.mathFormat.style = ej.officecommon.MathStyleType.Regular;
        var delimiter = math.mathParagraph.maths
            .add()
            .functions.add(ej.officecommon.MathFunctionType.Delimiter);
        addMathText(document, delimiter.equations.add(), 'z');
        addMathText(document, math.mathParagraph.maths.add(), '=');
        var nArray = math.mathParagraph.maths
            .add()
            .functions.add(ej.officecommon.MathFunctionType.NArray);
        nArray.nArrayCharacter = '∫';
        addMathText(document, nArray.subscript, '0');
        addMathText(document, nArray.superscript, '∞');
        var script = addMathScript(nArray.equation, ej.officecommon.MathScriptType.Superscript);
        addMathText(document, script.equation, 't');
        addMathText(document, script.script, 'z-1');
        script = addMathScript(nArray.equation, ej.officecommon.MathScriptType.Superscript);
        addMathText(document, script.equation, 'e');
        addMathText(document, script.script, '-t');
        addMathText(document, nArray.equation, 'dt');
        addMathText(document, math.mathParagraph.maths.add(), '=');
        var fraction = math.mathParagraph.maths
            .add()
            .functions.add(ej.officecommon.MathFunctionType.Fraction);
        script = addMathScript(fraction.numerator, ej.officecommon.MathScriptType.Superscript);
        addMathText(document, script.equation, 'e');
        addMathText(document, script.script, '-γz');
        addMathText(document, fraction.denominator, 'z');
        nArray = math.mathParagraph.maths
            .add()
            .functions.add(ej.officecommon.MathFunctionType.NArray);
        nArray.nArrayCharacter = '∏';
        addMathText(document, nArray.subscript, 'k=1');
        addMathText(document, nArray.superscript, '∞');
        script = addMathScript(nArray.equation, ej.officecommon.MathScriptType.Superscript);
        delimiter = script.equation.functions.add(ej.officecommon.MathFunctionType.Delimiter);
        var argument = delimiter.equations.add();
        addMathText(document, argument, '1+');
        var productFraction = argument.functions.add(ej.officecommon.MathFunctionType.Fraction);
        addMathText(document, productFraction.numerator, 'z');
        addMathText(document, productFraction.denominator, 'k');
        addMathText(document, script.script, '-1');
        script = addMathScript(nArray.equation, ej.officecommon.MathScriptType.Superscript);
        addMathText(document, script.equation, 'e');
        addMathText(document, script.script, 'z/k');
        addMathText(document, math.mathParagraph.maths.add(), ',');
        run = addMathText(document, math.mathParagraph.maths.add(), '  ');
        run.mathFormat.style = ej.officecommon.MathStyleType.Regular;
        addMathText(document, math.mathParagraph.maths.add(), 'γ');
        addMathText(document, math.mathParagraph.maths.add(), '≈0.577216');
    }
    /** Adds subscript values to one row of the triple-product matrix. */
    function addMatrixRowValues(document, row, text) {
        var subscripts = ['x', 'y', 'z'];
        for (var index = 0; index < 3; index++) {
            var cell = row.arguments.getItem(index);
            var script = addMathScript(cell, ej.officecommon.MathScriptType.Subscript);
            addMathText(document, script.equation, text);
            addMathText(document, script.script, subscripts[index]);
        }
    }

