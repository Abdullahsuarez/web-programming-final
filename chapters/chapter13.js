window.QUESTIONS.push(...[
  {
    "id": "13-01",
    "chapter": "13",
    "title": "Click changes background",
    "kind": "Write Code",
    "slides": "2–4, 15–17",
    "question": "Create a function named changeColor that changes the background color of the element with ID box to blue when clicked.",
    "explanation": "Register the function as the click handler using addEventListener. Update the element’s style.backgroundColor.",
    "tip": "Use changeColor, not changeColor(), when registering the listener.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<div id=\"box\" style=\"padding:25px;background:lightgray;cursor:pointer\">Click me</div>"
      },
      {
        "lang": "JavaScript",
        "code": "function changeColor() {\n    document.getElementById(\"box\").style.backgroundColor = \"blue\";\n    document.getElementById(\"box\").style.color = \"white\";\n}\nwindow.addEventListener(\"load\", function() {\n    document.getElementById(\"box\").addEventListener(\"click\", changeColor, false);\n}, false);"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": null,
    "exam": "Adapted from Final Web Programming, page 6.",
    "note": "",
    "extra": {},
    "marks": 3
  },
  {
    "id": "13-02",
    "chapter": "13",
    "title": "Registering event handlers",
    "kind": "Correct the Error",
    "slides": "3–4",
    "question": "Correct the event registration so clicking the button calls greet.",
    "explanation": "The addEventListener event name has no on prefix, and the function is passed without parentheses.",
    "tip": "Inline onclick uses a call; addEventListener uses a callback reference.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<button id=\"btn\">Click</button><p id=\"result\"></p>"
      },
      {
        "lang": "JavaScript",
        "code": "function greet() {\n    document.getElementById(\"result\").textContent = \"Hello\";\n}\ndocument.getElementById(\"btn\").addEventListener(\"click\", greet, false);"
      }
    ],
    "starter": "document.getElementById(\"btn\").addEventListener(\"onclick\", greet(), false);",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "13-03",
    "chapter": "13",
    "title": "Focus and blur — six fields",
    "kind": "Write Code",
    "slides": "5–10",
    "question": "Write JavaScript to display a different help message in tooltipText when each of the six form controls gains focus. Clear the message when it loses focus. Use a reusable registerEventListeners(object, message) function.",
    "explanation": "Each registration supplies an element and its own message. The focus handler uses that message; the blur handler clears the paragraph.",
    "tip": "Six controls = six calls to registerEventListeners, not six function definitions.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<form id=\"myForm\">\n    <label>Name <input id=\"name\"></label><br>\n    <label>Email <input id=\"email\" type=\"email\"></label><br>\n    <label>Liked our site <input id=\"like\" type=\"checkbox\"></label><br>\n    <label>Comments <textarea id=\"comments\"></textarea></label><br>\n    <button id=\"submit\" type=\"submit\">Submit</button>\n    <button id=\"reset\" type=\"reset\">Reset</button>\n</form>\n<p id=\"tooltipText\" style=\"min-height:24px;color:teal\"></p>"
      },
      {
        "lang": "JavaScript",
        "code": "var tooltipText;\nfunction init() {\n    tooltipText = document.getElementById(\"tooltipText\");\n    registerEventListeners(document.getElementById(\"name\"), \"Enter your name\");\n    registerEventListeners(document.getElementById(\"email\"), \"Enter your email\");\n    registerEventListeners(document.getElementById(\"like\"), \"Check this box if you liked our website\");\n    registerEventListeners(document.getElementById(\"comments\"), \"Enter additional comments\");\n    registerEventListeners(document.getElementById(\"submit\"), \"Click this button to submit the form\");\n    registerEventListeners(document.getElementById(\"reset\"), \"Click this button to clear the form\");\n}\nfunction registerEventListeners(object, message) {\n    object.addEventListener(\"focus\", function() {\n        tooltipText.innerHTML = message;\n    }, false);\n    object.addEventListener(\"blur\", function() {\n        tooltipText.innerHTML = \"\";\n    }, false);\n}\nwindow.addEventListener(\"load\", init, false);"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": null,
    "exam": "Adapted from Final Fall 25-26, page 4 and Final Web Programming, pages 7–8. Direct-message method chosen during revision.",
    "note": "The preview prevents form navigation separately so the help demo stays visible.",
    "extra": {
      "preventForm": true
    },
    "marks": 6
  },
  {
    "id": "13-04",
    "chapter": "13",
    "title": "Focus and blur — fill the blanks",
    "kind": "Fill in the Blanks",
    "slides": "5–10",
    "question": "Complete the reusable function and initialization for two form controls.",
    "explanation": "The first argument is the object; the second is its message. The same callback pattern works for any number of fields.",
    "tip": "Match the tooltipText variable name consistently.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<label>Name <input id=\"name\"></label><br><label>Email <input id=\"email\"></label><p id=\"tooltipText\"></p>"
      },
      {
        "lang": "JavaScript",
        "code": "var tooltipText;\nfunction init() {\n    tooltipText = document.getElementById(\"tooltipText\");\n    registerEventListeners(document.getElementById(\"name\"), \"Enter your name\");\n    registerEventListeners(document.getElementById(\"email\"), \"Enter your email\");\n}\nfunction registerEventListeners(object, message) {\n    object.addEventListener(\"focus\", function() { tooltipText.innerHTML = message; }, false);\n    object.addEventListener(\"blur\", function() { tooltipText.innerHTML = \"\"; }, false);\n}\nwindow.addEventListener(\"load\", init, false);"
      }
    ],
    "starter": "tooltipText = document.____(\"tooltipText\");\nregisterEventListeners(document.getElementById(\"name\"), \"Enter your name\");\nfunction registerEventListeners(object, message) {\n    ____.addEventListener(\"____\", function() {\n        tooltipText.innerHTML = ____;\n    }, false);\n    object.____(\"____\", function() {\n        tooltipText.innerHTML = \"\";\n    }, false);\n}",
    "trace": "",
    "expected": null,
    "exam": "Adapted from Final Web Programming, pages 7–8; cropped/inconsistent printed names corrected.",
    "note": "",
    "extra": {},
    "marks": 5
  },
  {
    "id": "13-05",
    "chapter": "13",
    "title": "Submit event and alert",
    "kind": "Write Code",
    "slides": "11–14",
    "question": "Write a function named validateForm that displays an alert \"Form submitted!\" when form myForm is submitted. Prevent navigation for this practice demo.",
    "explanation": "The submit event fires on the form. preventDefault cancels its default submission.",
    "tip": "Register submit on the form, not only the button.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<form id=\"myForm\"><input placeholder=\"Name\"><button type=\"submit\">Submit</button></form>"
      },
      {
        "lang": "JavaScript",
        "code": "function validateForm(event) {\n    event.preventDefault();\n    window.alert(\"Form submitted!\");\n}\ndocument.getElementById(\"myForm\").addEventListener(\"submit\", validateForm, false);"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": null,
    "exam": "Adapted from Final Web Programming, page 6.",
    "note": "The practice runner displays alert text in its dialog log instead of opening a blocking browser dialog.",
    "extra": {},
    "marks": 3
  },
  {
    "id": "13-06",
    "chapter": "13",
    "title": "Reset confirmation",
    "kind": "Correct the Error",
    "slides": "11–14",
    "question": "Correct the reset listener so pressing Cancel prevents the form from resetting.",
    "explanation": "Returning false from an addEventListener callback does not cancel the event. Use event.preventDefault when confirm returns false.",
    "tip": "Reset restores initial values, not always empty values.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<form id=\"myForm\"><input value=\"Initial name\"><button type=\"reset\">Reset</button></form>"
      },
      {
        "lang": "JavaScript",
        "code": "document.getElementById(\"myForm\").addEventListener(\"reset\", function(event) {\n    if (!window.confirm(\"Reset form?\")) {\n        event.preventDefault();\n    }\n}, false);"
      }
    ],
    "starter": "form.addEventListener(\"reset\", function() {\n    return window.confirm(\"Reset form?\");\n}, false);",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "Choose the confirm result above the preview, type a different name, then press Reset. The runner uses that selected Boolean result.",
    "extra": {
      "confirm": false
    },
    "marks": 2
  },
  {
    "id": "13-07",
    "chapter": "13",
    "title": "Change event",
    "kind": "Write Code",
    "slides": "15–17",
    "question": "Display the selected course whenever the drop-down list value changes.",
    "explanation": "change fires when the user commits a new selection. Read the select element’s value.",
    "tip": "select is a different event: it relates to selecting text.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<select id=\"course\"><option>Python</option><option>JavaScript</option><option>HTML</option></select><p id=\"result\"></p>"
      },
      {
        "lang": "JavaScript",
        "code": "function showCourse() {\n    var course = document.getElementById(\"course\").value;\n    document.getElementById(\"result\").textContent = course;\n}\ndocument.getElementById(\"course\").addEventListener(\"change\", showCourse, false);"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 3
  },
  {
    "id": "13-08",
    "chapter": "13",
    "title": "Keyboard and mouse events",
    "kind": "Fill in the Blanks",
    "slides": "15–17",
    "question": "Fill in the two event names to detect key release and double click.",
    "explanation": "keyup fires when a key is released. dblclick fires for a double click.",
    "tip": "keypress is deprecated in modern browsers.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<input id=\"field\" placeholder=\"Type here\"><button id=\"btn\">Double click</button><p id=\"result\"></p>"
      },
      {
        "lang": "JavaScript",
        "code": "var result = document.getElementById(\"result\");\ndocument.getElementById(\"field\").addEventListener(\"keyup\", function(event) {\n    result.textContent = \"Released: \" + event.key;\n}, false);\ndocument.getElementById(\"btn\").addEventListener(\"dblclick\", function() {\n    result.textContent = \"Double click\";\n}, false);"
      }
    ],
    "starter": "field.addEventListener(\"____\", keyHandler, false);\nbtn.addEventListener(\"____\", mouseHandler, false);",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  }
]);
