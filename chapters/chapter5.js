window.QUESTIONS.push(...[
  {
    "id": "5-01",
    "chapter": "5",
    "title": "Text shadow",
    "kind": "Write Code",
    "slides": "3–6",
    "question": "Add a gray text shadow 4px left, 5px down, with blur radius 3px.",
    "explanation": "The first two values are offsets, then the blur radius and color.",
    "tip": "Negative horizontal offset moves left.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<h1>Web Programming</h1>"
      },
      {
        "lang": "CSS",
        "code": "h1 { text-shadow: -4px 5px 3px gray; }"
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
    "id": "5-02",
    "chapter": "5",
    "title": "Box shadow",
    "kind": "Fill in the Blanks",
    "slides": "7",
    "question": "Complete box-shadow to offset 4px right, 5px down, blur 3px and spread 6px.",
    "explanation": "Spread changes shadow size; blur softens its edges.",
    "tip": "text-shadow does not have a spread radius.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<div class=\"box\">Shadow</div>"
      },
      {
        "lang": "CSS",
        "code": ".box { margin: 25px; padding: 20px; width: 130px; background: #e2e8f0; box-shadow: 4px 5px 3px 6px gray; }"
      }
    ],
    "starter": "box-shadow: ____ ____ ____ ____ gray;",
    "trace": "",
    "expected": null,
    "exam": "Adapted concept: Final Web Programming, page 1.",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "5-03",
    "chapter": "5",
    "title": "Multiple backgrounds",
    "kind": "Write Code",
    "slides": "8–11, 15",
    "question": "Place the star image at the top right without repeating, above a full-size texture.",
    "explanation": "The first background image is drawn closest to the viewer. Comma-separated properties correspond to layers.",
    "tip": "Order matters: first image is on top.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<div class=\"layer\">Two layers</div>"
      },
      {
        "lang": "CSS",
        "code": ".layer { width: 250px; height: 140px; background-image: url(\"assets/images/star.svg\"), url(\"assets/images/texture.svg\"); background-position: right top, center; background-repeat: no-repeat, no-repeat; background-size: 55px, cover; }"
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
    "id": "5-04",
    "chapter": "5",
    "title": "Contain vs cover",
    "kind": "Predict the Output",
    "slides": "13",
    "question": "Predict which image box displays the entire image and which may crop it.",
    "explanation": "contain preserves the entire image; cover fills the box and may crop. Both preserve aspect ratio.",
    "tip": "Cover = fill; contain = fit.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<p>contain</p><div class=\"contain\"></div><p>cover</p><div class=\"cover\"></div>"
      },
      {
        "lang": "CSS",
        "code": ".contain, .cover { width: 180px; height: 100px; border: 2px solid; background: #e2e8f0 url(\"assets/images/wide.svg\") center no-repeat; }\n.contain { background-size: contain; }\n.cover { background-size: cover; }"
      }
    ],
    "starter": "",
    "trace": "First: empty space possible. Second: fills the box, image may be cropped.",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "5-05",
    "chapter": "5",
    "title": "Background clip and origin",
    "kind": "Fill in the Blanks",
    "slides": "12, 14",
    "question": "Fill in the values to paint the background only inside the content box and position the image relative to the padding box.",
    "explanation": "background-clip controls the painting area; background-origin controls the positioning area.",
    "tip": "Default clip is border-box; default origin is padding-box.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<div class=\"box\">Content</div>"
      },
      {
        "lang": "CSS",
        "code": ".box { border: 10px dashed #64748b; padding: 30px; width: 170px; background: #a5f3fc url(\"assets/images/star.svg\") left top / 40px no-repeat; background-clip: content-box; background-origin: padding-box; }"
      }
    ],
    "starter": "background-clip: ____;\nbackground-origin: ____;",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "5-06",
    "chapter": "5",
    "title": "Animation keyframes",
    "kind": "Write Code",
    "slides": "16–22",
    "question": "Animate a square from left: 0px to left: 150px over 2 seconds. Repeat forever, alternating directions.",
    "explanation": "animation-name binds to @keyframes. duration controls one iteration, alternate reverses every other iteration.",
    "tip": "Remember position: relative for left to affect movement.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<div class=\"square\"></div>"
      },
      {
        "lang": "CSS",
        "code": ".square { position: relative; width: 45px; height: 45px; background: teal; animation-name: move; animation-duration: 2s; animation-iteration-count: infinite; animation-direction: alternate; }\n@keyframes move { from { left: 0px; } to { left: 150px; } }"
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
    "id": "5-07",
    "chapter": "5",
    "title": "Animation timing",
    "kind": "Correct the Error",
    "slides": "17–20",
    "question": "Correct the invalid timing function so the animation starts slowly and ends slowly.",
    "explanation": "ease-in-out is valid. linear-ease-out is not a CSS timing-function value.",
    "tip": "linear is constant speed; ease-in accelerates; ease-out decelerates.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<div class=\"ball\"></div>"
      },
      {
        "lang": "CSS",
        "code": ".ball { width: 40px; height: 40px; border-radius: 50%; background: #9333ea; position: relative; animation: move 2s ease-in-out infinite alternate; }\n@keyframes move { to { left: 150px; } }"
      }
    ],
    "starter": "animation-timing-function: linear-ease-out;",
    "trace": "",
    "expected": null,
    "exam": "Adapted concept: Final Fall 25-26, page 1.",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "5-08",
    "chapter": "5",
    "title": "Animation delay and count",
    "kind": "Predict the Output",
    "slides": "17–20",
    "question": "An animation lasts 2 seconds per iteration, has a 1-second delay and runs 3 times. How long until it completes?",
    "explanation": "Total time is delay plus duration multiplied by iteration count.",
    "tip": "The delay is normally applied once, not before every cycle.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<div class=\"box\"></div><p>Watch the three iterations.</p>"
      },
      {
        "lang": "CSS",
        "code": ".box { width: 50px; height: 50px; background: orange; position: relative; animation: move 2s 1s 3 alternate; }\n@keyframes move { from { left: 0; } to { left: 150px; } }"
      }
    ],
    "starter": "",
    "trace": "1 + (2 × 3) = 7 seconds. Without fill-mode, the element returns to its underlying style.",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  }
]);
