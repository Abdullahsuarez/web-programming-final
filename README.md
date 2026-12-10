# Web Programming Final — Study Lab

Independent study project for University of Sharjah Web Programming final preparation. English questions, code, answers, explanations, and exam tips. **109 questions: 73 coding/exam-style exercises and 36 theory MCQs.** Practice marks are estimates, not official marking criteria.

## Start in VS Code (Windows)

1. Extract `web-programming-final.zip` to Downloads or Documents. Keep the entire `web-programming-final` folder together.
2. Open VS Code, choose **File → Open Folder**, then choose `web-programming-final`.
3. Open Extensions (`Ctrl+Shift+X`). Search for **Live Server** by Ritwick Dey (`ritwickdey.LiveServer`). Install it if it is not already installed.
4. In the Explorer, right-click `index.html` → **Open with Live Server** (or click **Go Live** in the status bar).
5. Your browser opens the site, typically at `http://127.0.0.1:5500/index.html` (the port can differ).

No npm, React, Python, database, backend or internet is required to use the local examples. Internet is needed only for installing the extension, opening source links or loading YouTube. Avoid opening an HTML file inside the ZIP before extraction. If the Live Server context menu is missing, check that the full project folder is open and the extension is enabled. A normal local HTTP server also works.

## How to study

- Pick a chapter from the left. All coding questions displays all 73 coding questions; Quick theory MCQs displays the 36 theory questions.
- Read the question above the code. The model answer is visible by default. Hide it if you want to practice independently.
- Write Code questions include a full model answer; Fill in the Blanks and Correct the Error provide starter code; Predict the Output shows question code before the answer.
- Click Run Code to execute the fixed model answer in a fresh iframe. Interact with the resulting webpage (hover, type, click, play/pause). Reset removes the previous result. Narrow/Wide/Fit controls change the preview size. Wide may introduce horizontal scrolling.
- For prompt exercises, edit the demo input boxes before running. For confirm, select OK or Cancel. The preview logs prompt, alert and confirm messages instead of opening modal dialogs; the model code itself uses the normal browser methods. When copied into a normal standalone webpage, these methods use native dialogs. The Focus/Blur demo separately prevents form navigation.
- Copy beside a code block copies that block. Copy complete HTML combines the HTML, CSS and JavaScript into a standalone HTML document. For asset-based examples save it in this project root so the relative `assets/` paths still work.
- Mark as reviewed updates the progress counter; Bookmark saves important questions. Progress and theme are stored in localStorage for the current browser and Live Server origin. Changing host, port, browser or clearing site data can reset that saved state.
- No answer is submitted to any server; no account is needed.

## Contents

| Section | Coding | Theory |
|---|---:|---:|
| Chapter 4 — CSS | 9 | 5 |
| Chapter 5 — Advanced CSS | 8 | 5 |
| Chapter 6 — Introduction to JavaScript | 8 | 3 |
| Chapter 7 — Control Statements I | 8 | 3 |
| Chapter 8 — Control Statements II | 8 | 3 |
| Chapter 9 — Functions | 8 | 3 |
| Chapter 10 — Arrays | 8 | 3 |
| Chapter 13 — Events | 8 | 4 |
| Multimedia | 8 | 7 |
| **Total** | **73** | **36** |

Coding distribution: 28 Write Code, 22 Predict the Output, 17 Fill in the Blanks, 6 Correct the Error. The study bank is a targeted practice guide, not a verbatim transcription of all lecture slides or a guarantee of exam coverage.

## Sources

- [Official lecture folder](https://drive.google.com/drive/folders/1_xo9G-diodgeUmVWI0koJ3kq9_ecXMX4). All nine local PowerPoint files were opened and their slide text inspected; each question links to the relevant chapter and slide range. Selected prior lecture images and the previously reviewed code examples informed adaptations. Practice questions use new or adapted wording, not an official answer key.
- [Final Fall 25-26](https://drive.google.com/file/d/15PcS36xNmupqeSrnOwLPaIOs-9gs6rRm/view) and [Final Web Programming](https://drive.google.com/file/d/1Fn9dgqMynDntB4SeTyguU0UWopjlbCpI/view). The two eight-page local files were rendered for visual inspection. Adapted questions are labeled with the relevant file/page. The cropped switch fragment is treated as a concept, not an intact original question. The car commission threshold is deliberately changed to **at least 40%** to avoid an impossible exact percentage for three employees. Marks are practice estimates.
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/) is the technical reference for modern syntax and behavior. Lecture-era terminology and corrected examples are explained where relevant: array references, random ranges, submit/reset prevention, muted video, and older keyboard events.
- Images, short test video and quiet tone were generated locally for these demonstrations. The YouTube example uses the lecture video ID and requires internet/embedding permission. No third-party UI packages.

## Verification and limitations

- Node syntax checks passed for the application, chapter data and all model JavaScript snippets.
- Chromium loaded the application with inline resources and executed all 72 local coding exercises; expected outputs matched and no script errors were detected. Interaction tests passed for focus/blur, click, submit, reset (both confirm choices), change, video play/pause and width, and review/bookmark/theme controls. Audio and video decoded successfully with local media embedded for the test.
- Direct localhost navigation was blocked by the test environment, so the browser tests used in-memory HTML, CSS, scripts and data-URI copies of assets. The actual Live Server origin, network asset requests, localStorage persistence across page reloads, and YouTube playback could not be tested end-to-end here. Static asset paths exist in the delivered project. Browser autoplay policies may vary. The full code is available for inspection and editing in VS Code.
