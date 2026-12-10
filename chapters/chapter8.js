window.QUESTIONS.push(...[
  {
    "id": "8-01",
    "chapter": "8",
    "title": "Sum even numbers",
    "kind": "Write Code",
    "slides": "8, 13",
    "question": "Write a for loop that calculates the sum of all even integers from 2 through 100.",
    "explanation": "Start at 2 and increment by 2.",
    "tip": "Use <= 100 to include 100.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var total = 0;\nfor (var i = 2; i <= 100; i += 2) {\n    total += i;\n}\ndocument.writeln(total);"
      }
    ],
    "starter": "",
    "trace": "2 + 4 + … + 100 = 2550.",
    "expected": "2550",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 3
  },
  {
    "id": "8-02",
    "chapter": "8",
    "title": "Optional for expressions",
    "kind": "Fill in the Blanks",
    "slides": "11–12",
    "question": "Complete a for statement with no initialization expression that prints 5, 4, 3, 2, 1.",
    "explanation": "The expressions are optional, but both semicolons are required.",
    "tip": "A decreasing loop needs a decrement.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var i = 5;\nfor (; i >= 1; i--) {\n    document.writeln(i);\n}"
      }
    ],
    "starter": "var i = 5;\nfor (____ i >= 1; ____) { document.writeln(i); }",
    "trace": "",
    "expected": "5 4 3 2 1",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "8-03",
    "chapter": "8",
    "title": "Compound interest",
    "kind": "Write Code",
    "slides": "18–20",
    "question": "Calculate the amount after 3 years on a principal of 1000 with annual interest of 5%. Display each yearly amount to two decimal places.",
    "explanation": "Math.pow(1 + rate, year) gives the growth factor. toFixed(2) formats two decimal digits.",
    "tip": "5% is 0.05; Math.pow(base, exponent).",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var principal = 1000;\nvar rate = 0.05;\nfor (var year = 1; year <= 3; year++) {\n    var amount = principal * Math.pow(1 + rate, year);\n    document.writeln(year + \": \" + amount.toFixed(2) + \"<br>\");\n}"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "1: 1050.00\n2: 1102.50\n3: 1157.63",
    "exam": "",
    "note": "The lecture predates JavaScript’s ** exponentiation operator; use Math.pow for this course example.",
    "extra": {},
    "marks": 3
  },
  {
    "id": "8-04",
    "chapter": "8",
    "title": "Switch fall-through",
    "kind": "Predict the Output",
    "slides": "21–23",
    "question": "Predict the output when choice equals 1.",
    "explanation": "A matching case executes until break or the end of switch. Without break, execution falls through.",
    "tip": "Do not assume case conditions are rechecked after a match.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var choice = 1;\nswitch (choice) {\n    case 1: document.writeln(\"One\");\n    case 2: document.writeln(\"Two\"); break;\n    default: document.writeln(\"Other\");\n}"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "One Two",
    "exam": "Adapted from visible switch fragment, Final Web Programming, page 3; original prompt/options are incomplete.",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "8-05",
    "chapter": "8",
    "title": "Switch shared cases",
    "kind": "Fill in the Blanks",
    "slides": "21–23",
    "question": "Fill in the missing keyword to make choices 1 and 2 print Accepted without also printing Invalid.",
    "explanation": "Case labels can share a body. break exits the switch.",
    "tip": "default is optional.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var choice = 2;\nswitch (choice) {\n    case 1:\n    case 2: document.writeln(\"Accepted\"); break;\n    default: document.writeln(\"Invalid\");\n}"
      }
    ],
    "starter": "case 1:\ncase 2: document.writeln(\"Accepted\"); ____;\ndefault: document.writeln(\"Invalid\");",
    "trace": "",
    "expected": "Accepted",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "8-06",
    "chapter": "8",
    "title": "Logical operators",
    "kind": "Predict the Output",
    "slides": "30–35",
    "question": "Predict the three Boolean outputs.",
    "explanation": "AND needs both Boolean operands to be true, OR needs at least one, NOT negates.",
    "tip": "&& has higher precedence than ||.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var x = 10, y = 5;\ndocument.writeln(x > 8 && y > 7);\ndocument.writeln(x > 8 || y > 7);\ndocument.writeln(!(x > 8));"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "false true false",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "8-07",
    "chapter": "8",
    "title": "Short-circuit evaluation",
    "kind": "Predict the Output",
    "slides": "34",
    "question": "What is the final value of x?",
    "explanation": "The left side of && is false, so the right side is skipped.",
    "tip": "A skipped increment does not change the variable.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var x = 5;\nif (x > 10 && ++x > 3) document.writeln(\"Hello\");\ndocument.writeln(x);"
      }
    ],
    "starter": "",
    "trace": "5 > 10 is false; ++x never runs.",
    "expected": "5",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "8-08",
    "chapter": "8",
    "title": "Truthy and falsy",
    "kind": "Predict the Output",
    "slides": "37",
    "question": "Predict the output for a number zero and the string \"0\".",
    "explanation": "Zero is falsy; a nonempty string is truthy.",
    "tip": "\"false\" is also a truthy nonempty string.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var x = 0, y = \"0\";\nif (x) document.writeln(\"A\");\nelse document.writeln(\"B\");\nif (y) document.writeln(\"C\");\nelse document.writeln(\"D\");"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "B C",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  }
]);
