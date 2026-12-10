window.QUESTIONS.push(...[
  {
    "id": "mm-01",
    "chapter": "mm",
    "title": "HTML audio sources",
    "kind": "Write Code",
    "slides": "12–15, 18",
    "question": "Write HTML that plays a local audio file, includes MP3 and Ogg sources, and displays playback controls.",
    "explanation": "source supplies alternative resources. The browser chooses a supported resource. audio/mpeg is the MP3 MIME type.",
    "tip": "controls displays play, pause and volume controls.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<audio controls>\n    <source src=\"assets/audio/tone.ogg\" type=\"audio/ogg\">\n    <source src=\"assets/audio/tone.mp3\" type=\"audio/mpeg\">\n    Your browser does not support audio.\n</audio>"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": null,
    "exam": "Adapted concept: both previous finals (media sources and controls).",
    "note": "",
    "extra": {},
    "marks": 3
  },
  {
    "id": "mm-02",
    "chapter": "mm",
    "title": "Audio autoplay and loop",
    "kind": "Fill in the Blanks",
    "slides": "13–15",
    "question": "Complete the audio tag to request autoplay and loop without displaying controls.",
    "explanation": "Boolean attributes are true when present. Muted autoplay is more likely to be permitted.",
    "tip": "autoplay is not guaranteed by the browser.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<audio autoplay muted loop>\n    <source src=\"assets/audio/tone.mp3\" type=\"audio/mpeg\">\n</audio>\n<p>Audio has no visible controls.</p>"
      }
    ],
    "starter": "<audio ____ muted ____>\n    <source src=\"assets/audio/tone.mp3\" type=\"audio/mpeg\">\n</audio>",
    "trace": "",
    "expected": null,
    "exam": "Adapted concept: Final Fall 25-26, page 8.",
    "note": "Muted looping audio is intentionally silent. Use the previous audio question to hear the sample.",
    "extra": {},
    "marks": 2
  },
  {
    "id": "mm-03",
    "chapter": "mm",
    "title": "Embed and object",
    "kind": "Write Code",
    "slides": "16–19",
    "question": "Embed an image using embed and a second image using object. Include appropriate MIME type and dimensions.",
    "explanation": "embed uses src, while object uses data and a closing tag.",
    "tip": "Legacy media plug-ins are not required by modern HTML audio/video.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<embed src=\"assets/images/star.svg\" type=\"image/svg+xml\" width=\"100\" height=\"100\">\n<object data=\"assets/images/car.svg\" type=\"image/svg+xml\" width=\"160\" height=\"100\">Image unavailable</object>"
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
    "id": "mm-04",
    "chapter": "mm",
    "title": "Video attributes and source",
    "kind": "Write Code",
    "slides": "22–26",
    "question": "Create a 400px wide video with autoplay, muted audio and visible controls. Supply MP4 and WebM alternatives.",
    "explanation": "The width attribute controls the displayed video width. muted is the correct Boolean attribute.",
    "tip": "Do not write audio=\"muted\"; autoplay may be blocked.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<video width=\"400\" autoplay muted controls>\n    <source src=\"assets/videos/demo.mp4\" type=\"video/mp4\">\n    <source src=\"assets/videos/demo.webm\" type=\"video/webm\">\n    Your browser does not support video.\n</video>"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": null,
    "exam": "Adapted concept: Final Web Programming, page 2; Final Fall 25-26, page 8.",
    "note": "",
    "extra": {},
    "marks": 3
  },
  {
    "id": "mm-05",
    "chapter": "mm",
    "title": "Video poster and preload",
    "kind": "Fill in the Blanks",
    "slides": "23–26",
    "question": "Complete the video tag to display a poster before playback and request metadata only.",
    "explanation": "poster specifies an image. preload=\"metadata\" hints that metadata should be fetched.",
    "tip": "preload is a hint, not a guarantee.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<video width=\"320\" controls poster=\"assets/images/poster.svg\" preload=\"metadata\">\n    <source src=\"assets/videos/demo.mp4\" type=\"video/mp4\">\n</video>"
      }
    ],
    "starter": "<video width=\"320\" controls ____=\"assets/images/poster.svg\" ____=\"metadata\">\n    <source src=\"assets/videos/demo.mp4\" type=\"video/mp4\">\n</video>",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "mm-06",
    "chapter": "mm",
    "title": "Play and pause video",
    "kind": "Write Code",
    "slides": "27–28",
    "question": "Write a function named playPause() that plays a video with ID myVideo if it is paused, and pauses it otherwise.",
    "explanation": "paused is a Boolean property. play() and pause() are methods.",
    "tip": "Do not write paused() or pause without parentheses.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<button onclick=\"playPause()\">Play / Pause</button><br>\n<video id=\"myVideo\" width=\"320\" muted loop poster=\"assets/images/poster.svg\">\n    <source src=\"assets/videos/demo.mp4\" type=\"video/mp4\">\n</video>"
      },
      {
        "lang": "JavaScript",
        "code": "function playPause() {\n    var video = document.getElementById(\"myVideo\");\n    if (video.paused)\n        video.play();\n    else\n        video.pause();\n}"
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
    "id": "mm-07",
    "chapter": "mm",
    "title": "Resize video",
    "kind": "Fill in the Blanks",
    "slides": "27–28",
    "question": "Complete makeBig(), makeSmall() and makeNormal() to set the video widths to 420, 320 and 360 pixels.",
    "explanation": "The width property of the video element is numeric.",
    "tip": "Use video.width = 420, not video.width(420).",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<button onclick=\"makeBig()\">Big</button> <button onclick=\"makeSmall()\">Small</button> <button onclick=\"makeNormal()\">Normal</button><br><video id=\"video1\" width=\"360\" controls poster=\"assets/images/poster.svg\"><source src=\"assets/videos/demo.mp4\" type=\"video/mp4\"></video>"
      },
      {
        "lang": "JavaScript",
        "code": "var myVideo = document.getElementById(\"video1\");\nfunction makeBig() { myVideo.width = 420; }\nfunction makeSmall() { myVideo.width = 320; }\nfunction makeNormal() { myVideo.width = 360; }"
      }
    ],
    "starter": "function makeBig() { myVideo.____ = ____; }\nfunction makeSmall() { myVideo.____ = ____; }\nfunction makeNormal() { myVideo.____ = ____; }",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "mm-08",
    "chapter": "mm",
    "title": "YouTube iframe parameters",
    "kind": "Write Code",
    "slides": "29–32",
    "question": "Write an iframe to embed a YouTube video with ID tgbNymZ7vqY, request autoplay, muted audio, looping and hidden controls.",
    "explanation": "Use /embed/VIDEO_ID rather than watch?v=. Use ? before the first parameter and & between subsequent parameters. A single-video loop needs playlist=VIDEO_ID.",
    "tip": "External playback requires internet and embedding permission.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<iframe width=\"420\" height=\"236\"\n    src=\"https://www.youtube.com/embed/tgbNymZ7vqY?autoplay=1&amp;mute=1&amp;loop=1&amp;playlist=tgbNymZ7vqY&amp;controls=0\"\n    allow=\"autoplay; encrypted-media\" allowfullscreen>\n</iframe>"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "External example: offline preview is not available; network and YouTube embedding policy determine playback.",
    "extra": {
      "online": true
    },
    "marks": 3
  }
]);
