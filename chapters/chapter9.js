window.QUESTIONS.push(...[
  {
    "id": "9-01",
    "chapter": "9",
    "title": "Function definition and call",
    "kind": "Fill in the Blanks",
    "slides": "3, 5",
    "question": "Complete a function named calculate that returns the sum of two arguments; call it with 10 and 20.",
    "explanation": "Parameters appear in the definition; arguments appear at the call site. return sends the result to the caller.",
    "tip": "A function definition alone does not execute its body.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "function calculate(a, b) {\n    return a + b;\n}\nvar result = calculate(10, 20);\ndocument.writeln(result);"
      }
    ],
    "starter": "____ calculate(a, b) {\n    ____ a + b;\n}\nvar result = ____(10, 20);",
    "trace": "",
    "expected": "30",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "9-02",
    "chapter": "9",
    "title": "Maximum of three numbers",
    "kind": "Write Code",
    "slides": "10–14",
    "question": "Write a function maximum(x, y, z) that returns the largest of three numbers. Call it with 4, 9, 6.",
    "explanation": "Math.max is a predefined method of the Math object. The programmer-defined function returns its result.",
    "tip": "Match the requested function name and number of parameters.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "function maximum(x, y, z) {\n    return Math.max(x, y, z);\n}\ndocument.writeln(maximum(4, 9, 6));"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "9",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 3
  },
  {
    "id": "9-03",
    "chapter": "9",
    "title": "Return terminates execution",
    "kind": "Predict the Output",
    "slides": "9",
    "question": "Predict the value displayed by the caller.",
    "explanation": "The first executed return ends the function. Later statements do not run.",
    "tip": "A bare return or reaching the closing brace returns undefined.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "function test() {\n    return 50;\n    return 100;\n}\ndocument.writeln(test());"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "50",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "9-04",
    "chapter": "9",
    "title": "Local and global scope",
    "kind": "Predict the Output",
    "slides": "15",
    "question": "Predict the two displayed values.",
    "explanation": "The local declaration shadows the global variable.",
    "tip": "A parameter is also local to its function.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var x = 10;\nfunction test() {\n    var x = 50;\n    document.writeln(x);\n}\ntest();\ndocument.writeln(x);"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "50 10",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "9-05",
    "chapter": "9",
    "title": "Random die",
    "kind": "Write Code",
    "slides": "16",
    "question": "Generate a random integer from 1 to 6, inclusive.",
    "explanation": "Multiply by 6 to create six possible integer outcomes, floor, then shift by 1.",
    "tip": "Math.random never returns 1.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var number = Math.floor(Math.random() * 6) + 1;\ndocument.writeln(number);"
      }
    ],
    "starter": "",
    "trace": "Possible results: 1, 2, 3, 4, 5, 6.",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 3
  },
  {
    "id": "9-06",
    "chapter": "9",
    "title": "Random integer range",
    "kind": "Write Code",
    "slides": "16",
    "question": "Write a statement that generates a random integer between 5 and 12, inclusive.",
    "explanation": "Scale = maximum − minimum + 1 = 8. Shift = minimum = 5.",
    "tip": "Use Math.floor because the question requests an integer.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var number = Math.floor(Math.random() * 8) + 5;\ndocument.writeln(number);"
      }
    ],
    "starter": "",
    "trace": "floor(random × 8) produces 0–7; adding 5 produces 5–12.",
    "expected": null,
    "exam": "",
    "note": "The slide’s example with scale 4 and shift 3 actually produces 3–6, not 3–7.",
    "extra": {},
    "marks": 3
  },
  {
    "id": "9-07",
    "chapter": "9",
    "title": "Fix random range",
    "kind": "Correct the Error",
    "slides": "16",
    "question": "Correct the code so the result is an integer from 3 through 7 inclusive.",
    "explanation": "The scale is 7 − 3 + 1 = 5, not 4.",
    "tip": "Check both endpoints.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var n = Math.floor(Math.random() * 5) + 3;\ndocument.writeln(n);"
      }
    ],
    "starter": "var n = Math.floor(Math.random() * 4) + 3;",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "9-08",
    "chapter": "9",
    "title": "Methods vs functions",
    "kind": "Fill in the Blanks",
    "slides": "2–5, 9",
    "question": "Fill in the missing Math method and return keyword to calculate a square.",
    "explanation": "A method belongs to an object, such as Math.pow. A return expression supplies the value to the caller.",
    "tip": "Math uses capital M.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "function square(x) {\n    return Math.pow(x, 2);\n}\ndocument.writeln(square(7));"
      }
    ],
    "starter": "function square(x) {\n    ____ Math.____(x, 2);\n}",
    "trace": "",
    "expected": "49",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  }
]);
