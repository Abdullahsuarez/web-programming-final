window.QUESTIONS.push(...[
  {
    "id": "10-01",
    "chapter": "10",
    "title": "Array initialization",
    "kind": "Write Code",
    "slides": "2–3, 7–8",
    "question": "Declare an array named colors containing the values red, green and blue. Display its second element.",
    "explanation": "An initializer list uses square brackets. Indexing starts at zero.",
    "tip": "Use the requested variable name colors, and index 1 for the second element.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var colors = [\"red\", \"green\", \"blue\"];\ndocument.writeln(colors[1]);"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "green",
    "exam": "Adapted from Final Web Programming, page 5.",
    "note": "",
    "extra": {},
    "marks": 3
  },
  {
    "id": "10-02",
    "chapter": "10",
    "title": "Array constructor",
    "kind": "Predict the Output",
    "slides": "2–3",
    "question": "Predict the length and first element of the array.",
    "explanation": "A single integer argument to Array creates an array of that length with empty slots. Reading a missing element returns undefined.",
    "tip": "new Array(5) is not [5].",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var n = new Array(5);\ndocument.writeln(n.length);\ndocument.writeln(n[0]);"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "5 undefined",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "10-03",
    "chapter": "10",
    "title": "Growing arrays",
    "kind": "Predict the Output",
    "slides": "4–6",
    "question": "Predict the array length after assigning a value at index 4.",
    "explanation": "Assigning an index beyond the current length extends length to that index plus one.",
    "tip": "Length is not necessarily the number of assigned values.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var n = new Array();\nn[4] = 100;\ndocument.writeln(n.length);"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "5",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "10-04",
    "chapter": "10",
    "title": "Initialize array with a loop",
    "kind": "Correct the Error",
    "slides": "4–8",
    "question": "Correct the following code to fill exactly five array positions with the integers 1–5.",
    "explanation": "The first index is zero, the last is length − 1. Initialize values before arithmetic.",
    "tip": "Do not multiply uninitialized elements.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var n = new Array(5);\nfor (var i = 0; i < n.length; i++) {\n    n[i] = i + 1;\n}\ndocument.writeln(n.join(\" \"));"
      }
    ],
    "starter": "var n = new Array(5);\nfor (var i = 1; i <= 5; i++) n[i] *= 2;",
    "trace": "",
    "expected": "1 2 3 4 5",
    "exam": "Adapted concept: Final Web Programming, page 2.",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "10-05",
    "chapter": "10",
    "title": "Sum with for…in",
    "kind": "Fill in the Blanks",
    "slides": "9–10",
    "question": "Complete the loop to sum the values in the array.",
    "explanation": "for…in enumerates property keys (indices for this ordinary array). Access the value using n[i].",
    "tip": "The index is not the element value.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "var n = [10, 20, 30];\nvar total = 0;\nfor (var i in n) {\n    total += n[i];\n}\ndocument.writeln(total);"
      }
    ],
    "starter": "for (var i ____ n) { total += ____; }",
    "trace": "",
    "expected": "60",
    "exam": "",
    "note": "For modern general-purpose array iteration, for…of or an indexed for loop is usually preferable.",
    "extra": {},
    "marks": 2
  },
  {
    "id": "10-06",
    "chapter": "10",
    "title": "Random image generator",
    "kind": "Write Code",
    "slides": "11",
    "question": "Create an array of image names and randomly display one of them whenever the image is clicked.",
    "explanation": "Generate a random index from 0 to pictures.length − 1. Use setAttribute to change src.",
    "tip": "The HTML id and getElementById argument must match.",
    "blocks": [
      {
        "lang": "HTML",
        "code": "<img id=\"iconImg\" src=\"assets/images/car.svg\" width=\"170\" alt=\"Random vehicle\">\n<p>Click the image repeatedly.</p>"
      },
      {
        "lang": "JavaScript",
        "code": "var pictures = [\"car\", \"bus\", \"bike\"];\nfunction pickImage() {\n    var index = Math.floor(Math.random() * pictures.length);\n    document.getElementById(\"iconImg\").setAttribute(\"src\", \"assets/images/\" + pictures[index] + \".svg\");\n}\nfunction start() {\n    document.getElementById(\"iconImg\").addEventListener(\"click\", pickImage, false);\n}\nwindow.addEventListener(\"load\", start, false);"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": null,
    "exam": "",
    "note": "The lecture image and JavaScript IDs differ; this version uses one consistent ID and local SVG assets.",
    "extra": {},
    "marks": 3
  },
  {
    "id": "10-07",
    "chapter": "10",
    "title": "Passing arrays and scalar elements",
    "kind": "Predict the Output",
    "slides": "12–14",
    "question": "Predict the value of n[0] after the two function calls.",
    "explanation": "Changing an array through its shared object reference affects the original. Assigning a new value to a numeric parameter does not.",
    "tip": "Lecture wording: array by reference, scalar by value. Technically all JavaScript arguments are passed by value, including reference values.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "function modifyArray(arr) { arr[0] = 100; }\nfunction modifyElement(x) { x = 200; }\nvar n = [10, 20, 30];\nmodifyArray(n);\nmodifyElement(n[0]);\ndocument.writeln(n[0]);"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "100",
    "exam": "",
    "note": "",
    "extra": {},
    "marks": 2
  },
  {
    "id": "10-08",
    "chapter": "10",
    "title": "Append an element inside a function",
    "kind": "Predict the Output",
    "slides": "12–14",
    "question": "Predict the displayed array before and after calling addElement.",
    "explanation": "arr[arr.length] appends a value. Both variable names refer to the same array object. join combines elements using a separator.",
    "tip": "No return is needed to preserve the mutation.",
    "blocks": [
      {
        "lang": "JavaScript",
        "code": "function addElement(arr) {\n    arr[arr.length] = 4;\n}\nvar myArray = [1, 2, 3];\ndocument.writeln(\"Before: \" + myArray.join(\" \") + \"<br>\");\naddElement(myArray);\ndocument.writeln(\"After: \" + myArray.join(\" \"));"
      }
    ],
    "starter": "",
    "trace": "",
    "expected": "Before: 1 2 3\nAfter: 1 2 3 4",
    "exam": "Adapted from Final Web Programming, page 4.",
    "note": "",
    "extra": {},
    "marks": 2
  }
]);
