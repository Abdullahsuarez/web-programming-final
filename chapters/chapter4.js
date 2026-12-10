window.QUESTIONS.push(...[
  {
    "id": "4-01",
    "chapter": "4",
    "title": "Class and descendant selectors",
    "kind": "Write Code",
    "slides": "15–17, 28–29",
    "question": "Write CSS that makes all elements with class special blue and all em elements inside li elements bold and red.",
    "explanation": "A class selector begins with a dot. A space between selectors denotes a descendant.",
    "tip": "Do not use a comma for a descendant selector.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<p class=\"special\">Special text</p>\n<ul><li><em>Important</em></li></ul>\n<em>Outside list</em>"
      },
      {
        "lang": "CSS",
        "code": ".special { color: blue; }\nli em { color: red; font-weight: bold; }"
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
    "id": "4-02",
    "chapter": "4",
    "title": "External style sheet",
    "kind": "Fill in the Blanks",
    "slides": "25–27",
    "question": "Complete the HTML tag to load an external style sheet named example.css.",
    "explanation": "rel identifies the relationship and href specifies the CSS file.",
    "tip": "External CSS can be reused across pages.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<link rel=\"stylesheet\" type=\"text/css\" href=\"assets/example.css\">\n<p class=\"external-demo\">External CSS applied</p>"
      }
    ],
    "starter": "<link ____=\"stylesheet\" type=\"____\" ____=\"assets/example.css\">",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "The demo uses the included assets/example.css file.",
    "extra": {},
    "marks": 2
  },
  {
    "id": "4-03",
    "chapter": "4",
    "title": "Box model dimensions",
    "kind": "Predict the Output",
    "slides": "55–62",
    "question": "Calculate the border-box width and total horizontal space including margins for the following div.",
    "explanation": "With content-box sizing, add left and right padding and borders to width. Margins add outside space.",
    "tip": "Width is not the same as total occupied space.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<div id=\"box\">Content</div>\n<p id=\"result\"></p>"
      },
      {
        "lang": "CSS",
        "code": "#box { width: 200px; padding: 10px; border: 5px solid teal; margin: 20px; background: #e0f2fe; }"
      },
      {
        "lang": "JavaScript",
        "code": "var box = document.getElementById(\"box\");\ndocument.getElementById(\"result\").textContent = \"Border box: \" + box.offsetWidth + \"px; with margins: \" + (box.offsetWidth + 40) + \"px\";"
      }
    ],
    "starter": "",
    "trace": "200 + 20 + 10 = 230px; 230 + 40 = 270px.",
    "expected": "Border box: 230px; with margins: 270px",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "4-04",
    "chapter": "4",
    "title": "Positioning and stacking",
    "kind": "Write Code",
    "slides": "31–36",
    "question": "Place a blue box 30px from the left and 20px from the top of a positioned container. Make it appear above the orange box.",
    "explanation": "Absolute positioning removes the element from normal flow. A positioned parent establishes its containing block. z-index orders overlapping siblings.",
    "tip": "Use position: relative on the container.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<div class=\"stage\"><div class=\"orange\">Back</div><div class=\"blue\">Front</div></div>"
      },
      {
        "lang": "CSS",
        "code": ".stage { position: relative; height: 130px; }\n.orange { position: absolute; left: 65px; top: 40px; width: 100px; height: 65px; background: orange; }\n.blue { position: absolute; left: 30px; top: 20px; width: 100px; height: 65px; background: steelblue; color: white; z-index: 2; }"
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
    "id": "4-05",
    "chapter": "4",
    "title": "Overflow",
    "kind": "Fill in the Blanks",
    "slides": "46–49",
    "question": "Complete the CSS to keep the box 150px wide and 70px high, and show scrollbars only when needed.",
    "explanation": "overflow: auto adds scrolling when content exceeds the available area.",
    "tip": "hidden clips; scroll provides a scrolling mechanism even if unnecessary.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<div class=\"box\">A long line of text. More information follows. Scroll down to read the remaining words. This content is intentionally longer than the box.</div>"
      },
      {
        "lang": "CSS",
        "code": ".box { width: 150px; height: 70px; overflow: auto; border: 1px solid; }"
      }
    ],
    "starter": ".box { width: 150px; height: 70px; overflow: ____; }",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "4-06",
    "chapter": "4",
    "title": "Media queries",
    "kind": "Write Code",
    "slides": "63–65",
    "question": "Set the page background to pink by default and lightgreen on screens at least 600px wide. Set the print background to white.",
    "explanation": "The screen media query applies only when the viewport is wide enough. The print rule applies to printing.",
    "tip": "Resize the preview to compare the screen rules.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<h2>Responsive page</h2><p>Change the preview width.</p>"
      },
      {
        "lang": "CSS",
        "code": "body { background: pink; }\n@media screen and (min-width: 600px) { body { background: lightgreen; } }\n@media print { body { background: white; } }"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "Use the Narrow / Wide preview control.",
    "extra": {},
    "marks": 3
  },
  {
    "id": "4-07",
    "chapter": "4",
    "title": "Font units and cascade",
    "kind": "Predict the Output",
    "slides": "8–9, 18, 22, 50–54",
    "question": "What are the size and color of the paragraph? The parent has font-size: 20px; the paragraph uses 2.5em and inline green.",
    "explanation": "For font-size, em is relative to the parent font size. The inline declaration overrides the ordinary p color rule in this example.",
    "tip": "2.5em is not 2.5px.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<div style=\"font-size: 20px\"><p style=\"color: green\">Hello</p></div>"
      },
      {
        "lang": "CSS",
        "code": "p { font-size: 2.5em; color: red; }"
      }
    ],
    "starter": "",
    "trace": "20 × 2.5 = 50px. Inline color = green.",
    "expected": "Hello",
    "exam": "Adapted concept: Final Fall 25-26, page 3 (class and em).",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "4-08",
    "chapter": "4",
    "title": "Drop-down menu",
    "kind": "Fill in the Blanks",
    "slides": "66–71",
    "question": "Fill in the two display values so that the list is hidden until the user hovers over nav.",
    "explanation": "The descendant ul is hidden initially. The :hover rule displays it when the pointer is over nav.",
    "tip": "Use display: none, not visibility: hidden, to remove layout space.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<nav>Menu<ul><li>Books</li><li>Beauty</li><li>Electronics</li></ul></nav>"
      },
      {
        "lang": "CSS",
        "code": "nav { width: 12em; background: lightblue; padding: 8px; }\nnav ul { display: none; margin: 0; padding: 0; list-style: none; }\nnav:hover ul { display: block; }\nnav ul li { padding: 5px; background: yellow; }\nnav ul li:hover { background: lightgreen; }"
      }
    ],
    "starter": "nav ul { display: ____; }\nnav:hover ul { display: ____; }",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "Hover over Menu in the preview.",
    "extra": {},
    "marks": 2
  },
  {
    "id": "4-09",
    "chapter": "4",
    "title": "RGBA and inline elements",
    "kind": "Write Code",
    "slides": "23–24, 43–45",
    "question": "Use a span to give only the word Important a blue background with 50% opacity.",
    "explanation": "span groups inline content. rgba sets the alpha of the background color, not the opacity of the whole element.",
    "tip": "Alpha 0 is transparent; 1 is opaque.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<p>This is <span class=\"highlight\">Important</span> information.</p>"
      },
      {
        "lang": "CSS",
        "code": ".highlight { background-color: rgba(0, 0, 255, 0.5); }"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 3
  }
]);
