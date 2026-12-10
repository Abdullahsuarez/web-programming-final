window.QUESTIONS.push(...[
  {
    "id": "7-01",
    "chapter": "7",
    "title": "If / else grading",
    "kind": "Write Code",
    "slides": "5–8",
    "question": "Write an if…else statement that displays Pass for a mark of at least 60 and Fail otherwise.",
    "explanation": "Only one branch runs. >= includes the boundary value 60.",
    "tip": "At least means greater than or equal to.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var mark = 60;\nif (mark >= 60)\n    document.writeln(\"Pass\");\nelse\n    document.writeln(\"Fail\");"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "Pass",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 3
  },
  {
    "id": "7-02",
    "chapter": "7",
    "title": "Nested decisions",
    "kind": "Predict the Output",
    "slides": "8, 15",
    "question": "Predict the output of this nested selection statement.",
    "explanation": "Without braces, else attaches to the nearest unmatched if.",
    "tip": "Use braces to make nested conditions clear.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var x = 8;\nif (x > 5)\n    if (x > 10)\n        document.writeln(\"A\");\n    else\n        document.writeln(\"B\");"
      }
    ],
    "starter": "",
    "trace": "x > 5 is true; x > 10 is false; inner else executes.",
    "expected": "B",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "7-03",
    "chapter": "7",
    "title": "While loop accumulator",
    "kind": "Fill in the Blanks",
    "slides": "9–10",
    "question": "Complete the loop so it adds integers from 1 through 5.",
    "explanation": "Initialize total to zero and increment the counter each iteration.",
    "tip": "The condition includes 5.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var total = 0;\nvar i = 1;\nwhile (i <= 5) {\n    total += i;\n    i++;\n}\ndocument.writeln(total);"
      }
    ],
    "starter": "var total = ____;\nvar i = 1;\nwhile (i ____ 5) {\n    total += ____;\n    ____;\n}",
    "trace": "Totals: 1, 3, 6, 10, 15.",
    "expected": "15",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "7-04",
    "chapter": "7",
    "title": "Class average",
    "kind": "Write Code",
    "slides": "10–14",
    "question": "Using a while loop, read 3 integer grades, calculate the average and display it.",
    "explanation": "The loop runs three times, accumulating each grade. Divide by the number of grades after the loop.",
    "tip": "Do not divide the running total inside the loop.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var total = 0;\nvar counter = 1;\nwhile (counter <= 3) {\n    var grade = parseInt(window.prompt(\"Enter grade\", \"80\"), 10);\n    total += grade;\n    counter++;\n}\nvar average = total / 3;\ndocument.writeln(average);"
      }
    ],
    "starter": "",
    "trace": "Demo inputs 70, 80, 90 → total 240 → average 80.",
    "expected": "80",
    "exam": "",
    "note": "",
    "extra": {
      "prompts": [
        "70",
        "80",
        "90"
      ]
    },
    "marks": 3
  },
  {
    "id": "7-05",
    "chapter": "7",
    "title": "Pass and fail counters",
    "kind": "Write Code",
    "slides": "15–19",
    "question": "Read three exam results (1 = pass, 2 = fail) using a while loop. Display the number of passes and failures. Assume valid input.",
    "explanation": "Maintain separate counters and update the appropriate one for each result.",
    "tip": "Initialize both counters to zero.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var passes = 0, failures = 0, i = 1;\nwhile (i <= 3) {\n    var result = parseInt(window.prompt(\"1 = pass, 2 = fail\", \"1\"), 10);\n    if (result === 1)\n        passes++;\n    else\n        failures++;\n    i++;\n}\ndocument.writeln(\"Passes: \" + passes + \"<br>Failures: \" + failures);"
      }
    ],
    "starter": "",
    "trace": "Demo inputs 1, 2, 1 → two passes and one failure.",
    "expected": "Passes: 2\nFailures: 1",
    "exam": "",
    "note": "",
    "extra": {
      "prompts": [
        "1",
        "2",
        "1"
      ]
    },
    "marks": 3
  },
  {
    "id": "7-06",
    "chapter": "7",
    "title": "Arithmetic assignment",
    "kind": "Predict the Output",
    "slides": "20–21",
    "question": "Predict the final value of x.",
    "explanation": "Each compound assignment updates the same variable.",
    "tip": "x *= 2 is equivalent to x = x * 2.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var x = 10;\nx += 5;\nx *= 2;\nx %= 7;\ndocument.writeln(x);"
      }
    ],
    "starter": "",
    "trace": "10 → 15 → 30 → 2.",
    "expected": "2",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "7-07",
    "chapter": "7",
    "title": "Preincrement and postincrement",
    "kind": "Predict the Output",
    "slides": "22–25",
    "question": "Predict the three displayed values.",
    "explanation": "Postincrement returns the old value before incrementing. Preincrement increments first.",
    "tip": "Track each variable after each statement.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var x = 4;\nvar a = x++;\nvar b = ++x;\ndocument.writeln(a, \" \", b, \" \", x);"
      }
    ],
    "starter": "",
    "trace": "a = 4; x becomes 5; ++x makes x = 6, b = 6.",
    "expected": "4 6 6",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "7-08",
    "chapter": "7",
    "title": "Sales commission practice",
    "kind": "Write Code",
    "slides": "8–10, 15",
    "question": "Three employees earn a base salary of 5000 plus 200 per car sold. Read their sales counts, display each salary, and display the percentage who sold more than 5 cars. If at least 40% sold more than 5, print Good performance. Assume nonnegative integer inputs.",
    "explanation": "Use an accumulator for qualifying employees and compute the percentage after the loop.",
    "tip": "At least 40% of three requires two or more employees. Exactly 40% is impossible for three.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var count = 0;\nvar i = 1;\nwhile (i <= 3) {\n    var cars = parseInt(window.prompt(\"Cars sold\", \"6\"), 10);\n    var salary = 5000 + cars * 200;\n    document.writeln(\"Employee \" + i + \": \" + salary + \"<br>\");\n    if (cars > 5) count++;\n    i++;\n}\nvar percent = count / 3 * 100;\ndocument.writeln(percent.toFixed(2) + \"%<br>\");\nif (percent >= 40) document.writeln(\"Good performance\");"
      }
    ],
    "starter": "",
    "trace": "Demo 6, 4, 8 → 6200, 5800, 6600 → 66.67%.",
    "expected": "Employee 1: 6200\nEmployee 2: 5800\nEmployee 3: 6600\n66.67%\nGood performance",
    "exam": "Adapted from Final Fall 25-26, page 5; threshold phrased as at least 40% for a coherent practice problem.",
    "note": "",
    "extra": {
      "prompts": [
        "6",
        "4",
        "8"
      ]
    },
    "marks": 5
  }
]);
