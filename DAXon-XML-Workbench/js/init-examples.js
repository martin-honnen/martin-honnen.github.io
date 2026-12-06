function setEditorFromUrl(url, editor, type) {
    var req = new XMLHttpRequest();
    req.open('GET', url);
    req.onload = function () {
        setDocument(editor, req.responseText, type ? type : 'xml');
    };
    req.send();
}

function loadDefaults() {
    setEditorFromUrl('examples/defaults/default.xml', inputEditor);
    setEditorFromUrl('examples/defaults/default.xsl', codeEditor);
}

function loadExample(codeSample, codeType, inputSample, inputType, validate) {
    if (validate)  {
        window.validate = validate;
    }
    else {
        window.validate = '';
    }
    if (codeSample) {
    setEditorFromUrl(codeSample, codeEditor, codeType);
    codeBaseURI = new URL(codeSample, document.location).href;
    document.getElementById('input-type-form').elements['code-type'].value = codeType;
  }

  if (inputSample) {
    setEditorFromUrl(inputSample, inputEditor, inputType);
    inputBaseURI = new URL(inputSample, document.location).href;
    document.getElementById('input-type-form').elements['input-type'].value = inputType;
  }
  else {
      setDocument(inputEditor, '');
      document.getElementById('input-type-form').elements['input-type'].value = 'None';
  }
}


function save(form) {
    history.pushState(null, null, '?' + new URLSearchParams(
        {
            code: codeEditor.session.getValue(),
            input: inputEditor.session.getValue(),
            'code-type' : form.elements['code-type'].value,
            'input-type': form.elements['input-type'].value,
            'auto-evaluate' : document.getElementById('auto-evaluate').checked
        }
    ).toString());
}

function load(location) {
    if (!location.search) {
        loadDefaults();
    }
    var searchParams = new URL(location).searchParams;
    if (searchParams.has("input") && searchParams.has("code") && searchParams.has("input-type") && searchParams.has("code-type")) {
        const inputCode = searchParams.get('input');
        const code = searchParams.get('code');
        const codeType = searchParams.get('code-type');
        const inputType = searchParams.get('input-type');
        const autoEval = searchParams.get('auto-evaluate') === 'true';

        setDocument(codeEditor, code, codeType.toLocaleLowerCase());
        setDocument(inputEditor, inputCode, inputType === 'JSON' ? 'json' : inputType === 'HTML' ? 'html' : 'xml');

        document.getElementById('input-type-form').elements['code-type'].value = codeType;

        document.getElementById('input-type-form').elements['input-type'].value = inputType;

        document.getElementById('auto-evaluate').checked = autoEval;
    }
    else {
        loadDefaults();
    }
}

load(document.location);