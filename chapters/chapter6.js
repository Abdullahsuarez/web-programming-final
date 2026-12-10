window.QUESTIONS.push(...[
  {
    "id": "6-01",
    "chapter": "6",
    "title": "Strings and concatenation",
    "kind": "Predict the Output",
    "slides": "12–17",
    "question": "Predict the displayed output of the following script.",
    "explanation": "When one operand of + is a string, JavaScript concatenates after converting the other operand.",
    "tip": "Parentheses can force addition before concatenation.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "document.writeln(\"Total: \" + 4 + 5);\ndocument.writeln(\"<br>Total: \" + (4 + 5));"
      }
    ],
    "starter": "",
    "trace": "\"Total: \" + 4 → \"Total: 4\"; + 5 → \"Total: 45\". (4 + 5) → 9.",
    "expected": "Total: 45\nTotal: 9",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "6-02",
    "chapter": "6",
    "title": "Prompt returns a string",
    "kind": "Predict the Output",
    "slides": "28–32",
    "question": "Predict the output when the user enters 3 and 4 in the two prompts.",
    "explanation": "prompt returns strings for entered text. + concatenates the strings.",
    "tip": "Convert with parseInt before adding integers.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var a = window.prompt(\"First number\", \"3\");\nvar b = window.prompt(\"Second number\", \"4\");\ndocument.writeln(a + b);"
      }
    ],
    "starter": "",
    "trace": "\"3\" + \"4\" = \"34\".",
    "expected": "34",
    "exam": "Adapted concept: Final Web Programming, page 2; Final Fall 25-26, page 8.",
    "note": "",
    "extra": {
      "prompts": [
        "3",
        "4"
      ]
    },
    "marks": 2
  },
  {
    "id": "6-03",
    "chapter": "6",
    "title": "Adding input integers",
    "kind": "Fill in the Blanks",
    "slides": "32–34",
    "question": "Fill the blanks to read two integers and print their sum.",
    "explanation": "parseInt converts the beginning of a numeric string to an integer. Base 10 makes the intention explicit.",
    "tip": "prompt alone does not convert the input.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var a = parseInt(window.prompt(\"First integer\", \"12\"), 10);\nvar b = parseInt(window.prompt(\"Second integer\", \"8\"), 10);\ndocument.writeln(a + b);"
      }
    ],
    "starter": "var a = ____(window.____(\"First integer\", \"12\"), 10);\nvar b = ____(window.prompt(\"Second integer\", \"8\"), 10);\ndocument.____(a + b);",
    "trace": "12 + 8 = 20 using the default demo inputs.",
    "expected": "20",
    "exam": "",
    "note": "",
    "extra": {
      "prompts": [
        "12",
        "8"
      ]
    },
    "marks": 2
  },
  {
    "id": "6-04",
    "chapter": "6",
    "title": "parseInt and parseFloat",
    "kind": "Predict the Output",
    "slides": "32–34",
    "question": "Predict the output when the string \"7.85\" is converted using parseInt and parseFloat.",
    "explanation": "parseInt reads the integer prefix; parseFloat reads a floating-point numeric prefix.",
    "tip": "parseInt does not round to the nearest integer.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var value = \"7.85\";\ndocument.writeln(parseInt(value, 10));\ndocument.writeln(parseFloat(value));"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "7 7.85",
    "exam": "Adapted concept: Final Web Programming, page 2.",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "6-05",
    "chapter": "6",
    "title": "Arithmetic precedence",
    "kind": "Predict the Output",
    "slides": "39–42",
    "question": "What is the output of this arithmetic expression?",
    "explanation": "Multiplication and remainder have higher precedence than addition.",
    "tip": "Evaluate operators at the same precedence left to right in this example.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var x = 5 + 3 * 4 % 5;\ndocument.writeln(x);"
      }
    ],
    "starter": "",
    "trace": "3 × 4 = 12; 12 % 5 = 2; 5 + 2 = 7.",
    "expected": "7",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "6-06",
    "chapter": "6",
    "title": "Equality and assignment",
    "kind": "Correct the Error",
    "slides": "30, 43–45",
    "question": "Correct the condition so it compares x with 5 instead of assigning 5 to x.",
    "explanation": "= assigns; == compares with possible coercion; === compares without coercion.",
    "tip": "Use === for strict equality.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var x = 3;\nif (x === 5)\n    document.writeln(\"Yes\");\nelse\n    document.writeln(\"No\");"
      }
    ],
    "starter": "var x = 3;\nif (x = 5) document.writeln(\"Yes\");",
    "trace": "",
    "expected": "No",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "6-07",
    "chapter": "6",
    "title": "Date object",
    "kind": "Write Code",
    "slides": "46–49",
    "question": "Create a Date object named today representing the current date and time, then display the current hour.",
    "explanation": "new Date() creates a Date object using the current time. getHours returns the local hour from 0 to 23.",
    "tip": "The constructor uses capital D.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var today = new Date();\ndocument.writeln(today.getHours());"
      }
    ],
    "starter": "",
    "trace": "Output depends on the browser’s current local time.",
    "expected": null,
    "exam": "Adapted concept: Final Web Programming, page 5.",
    "note": "",
    "extra": {},
    "marks": 3
  },
  {
    "id": "6-08",
    "chapter": "6",
    "title": "Comments and escape sequences",
    "kind": "Predict the Output",
    "slides": "8, 12, 18–20, 27",
    "question": "What will be shown by the browser?",
    "explanation": "A line beginning with // is a comment. The escaped double quotes become actual quotation marks in the output.",
    "tip": "writeln adds a source newline, not necessarily a visible line break.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "// document.writeln(\"Hidden\");\ndocument.writeln(\"She said \\\"Hello\\\"\");"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "She said \"Hello\"",
    "exam": "Adapted concept: Final Fall 25-26, page 2.",
    "note": "",
    "extra": {},
    "marks": 2
  }
]);
