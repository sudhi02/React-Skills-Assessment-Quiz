# React Skills Assessment Quiz

A lightweight React-based quiz application designed to help developers practice and evaluate their React knowledge. The app provides multiple-choice quizzes, per-quiz results, review mode, and a simple profile/dashboard to manage progress.

## ✨ Key Features

- Multiple-choice quizzes with instant feedback
- Quiz dashboard listing available quizzes
- Per-quiz results screen with score and details
- Review mode to go back over questions and correct answers
- Finished quiz summary with correct/incorrect breakdown
- Simple user profile and sidebar navigation
- Responsive layout using plain CSS (mobile & desktop friendly)
- Questions stored in a local question list for easy editing

## 🚀 Quick Start

These steps will get you a local copy running for development and testing.

### Prerequisites

- Node.js (v14 or later recommended)
- npm (bundled with Node) or yarn

### Install and run

1. Install dependencies:

```powershell
npm install
```

2. Start the development server:

```powershell
npm start
```

3. Open the app in your browser at http://localhost:3000

4. Build for production:

```powershell
npm run build
```

## 🛠️ Technology Stack

- React (Create React App)
- JavaScript (ES6+)
- CSS (project-local styles in `Style/style.css`)
- Local question store (simple JS file at `DB/QuestionList.js`)

Optional / future:
- Add Redux or Context for global state
- Convert question store to JSON or external API

## 📁 Project Structure

Top-level layout of this repository (key files/folders):

```
package.json
README.md
public/
  index.html
  favicon.ico
src/
  index.js                # App entry point
  App.js                  # Main app wrapper and routes
  reportWebVitals.js
  setupTests.js
  Component/               # UI components for the quiz app
    Dashboard.js           # Lists quizzes and user progress
    FinishedQuiz.js        # Summary shown after completing a quiz
    Footer.js
    Header.js
    Profile.js             # Simple profile page
    Quiz.js                # Core quiz component (question + answers)
    QuizApp.js             # Quiz flow controller
    Quizzes.js             # Quiz list and selection
    Results.js             # Detailed results view
    ReviewQuiz.js          # Review answers after finishing
    Sidebar.js             # Navigation sidebar
  DB/
    QuestionList.js        # Local question bank (edit to add/change questions)
  Style/
    style.css              # App styles
  Util/
    Common.js              # Helper utilities

```

## How to Use

1. Open the app in your browser (development: http://localhost:3000).
2. From the Dashboard or Quizzes list, choose a quiz to start.
3. Answer each multiple-choice question and submit.
4. After completing the quiz you'll see the Finished Quiz summary with your score.
5. Use the Review feature to see correct answers and explanations (if available).
6. View your profile/dashboard to track completed quizzes and scores.

Tips:
- Edit `DB/QuestionList.js` to update or add new questions.
- Styles live in `Style/style.css` — tweak for theming.

## Development Notes & Contract

- Inputs: question objects in `DB/QuestionList.js` (expects fields like id, question, answers, correctAnswer)
- Outputs: score and per-question correctness recorded in app state
- Error modes: missing/invalid question data will render a fallback message; edit question list to fix

Edge cases considered:
- Empty question list: dashboard shows a friendly message
- Navigation mid-quiz: state persists during the session (no server persistence)
- Invalid answer payloads: guarded in the quiz component

## Contributing

Contributions are welcome. Suggested workflow:

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/my-change`
3. Commit your changes and push
4. Open a pull request and describe your changes

For major changes, open an issue first to discuss design and scope.

## License

This project doesn't specify a license by default. If you want to make it open source, add a LICENSE file (MIT is a common choice).

## Author

Sudhi (sumanlata.career01@gmail.com)

---

If you'd like, I can also:
- add a short CONTRIBUTING.md with PR template
- convert `DB/QuestionList.js` to JSON + a tiny loader utility
- add a sample test for the Quiz component

Tell me which of those you'd like next.