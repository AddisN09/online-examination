# General Knowledge Online Examination

A simple browser-based General Knowledge Examination Practice application built using **HTML, CSS, and Vanilla JavaScript**.

Students can enter their username and password, read examination instructions, take a timed multiple-choice examination, navigate between questions, and view their results.

## Features

- **Student Login:** Students can enter any username and password. No authentication or account verification is required.
- **Examination Instructions:** Students see instructions before starting the examination.
- **Multiple-Choice Questions:** Each question provides four possible answers.
- **Question Navigation Grid:** A sidebar displays all question numbers and their status.
  - Green: Answered questions.
  - Orange: Current question.
  - Grey: Unanswered questions.
- **Direct Navigation:** Students can click any question number to jump directly to it.
- **Answer Selection:** Students can select and change their answers.
- **Countdown Timer:** Students have 20 minutes to complete the examination.
- **Automatic Submission:** The examination is submitted when the timer reaches zero.
- **Results and Scoring:** Students receive their score and percentage.
- **Answer Review:** Students can review their selected answers, correct answers, and explanations.
- **Retry Examination:** Students can take the examination again.
- **Responsive Design:** The interface adapts to different screen sizes.

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla JavaScript)

## Project Structure

```text
general-knowledge-exam/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   ├── questions.js
│   └── app.js
│
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone <repository-url>
```

### 2. Open the Project

```bash
cd general-knowledge-exam
```

### 3. Run the Application

Open `index.html` in your browser.

You can also use the Live Server extension in Visual Studio Code.

## Questions Structure

Questions are stored in `js/questions.js` as an array of JavaScript objects.

Each question follows this structure:

```javascript
{
    question: "What is the capital of France?",
    options: [
        "London",
        "Berlin",
        "Paris",
        "Madrid"
    ],
    answer: 2,
    explanation: "Paris is the capital of France."
}
```

The `answer` property represents the zero-based index of the correct option.

## Examination Flow

1. Student enters a username and password.
2. Student reads the examination instructions.
3. Student clicks Start Examination.
4. The countdown timer begins.
5. Student answers questions and navigates using the question grid.
6. Student submits the examination or the timer expires.
7. The application calculates and displays the results.
8. Student reviews the answers and can retry.

## Important Notes

- This is a frontend-only practice application.
- Login is simulated; any non-empty username and password are accepted.
- No backend, database, or real authentication system is implemented.
- Examination results are not permanently stored.
- The questions and answers are accessible through the browser's JavaScript files. This application is not intended for secure or high-stakes examinations.

## License

This project is open source and available for educational and learning purposes.