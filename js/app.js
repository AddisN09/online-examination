 
// ==========================================
// 1. Application State
// ==========================================

let currentQuestionIndex = 0;
let userAnswers = new Array(questions.length).fill(null);

let timeRemaining = 20 * 60;
let timerInterval = null;
let examSubmitted = false;
let studentUsername = "";


// ==========================================
// 2. DOM Elements
// ==========================================

// Login elements
const loginScreen = document.getElementById("login-screen");
const loginForm = document.getElementById("login-form");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginError = document.getElementById("login-error");

// Other screens
const welcomeScreen = document.getElementById("welcome-screen");
const examScreen = document.getElementById("exam-screen");
const resultScreen = document.getElementById("result-screen");

// Buttons
const startBtn = document.getElementById("start-btn");
const previousBtn = document.getElementById("previous-btn");
const nextBtn = document.getElementById("next-btn");
const submitBtn = document.getElementById("submit-btn");
const retryBtn = document.getElementById("retry-btn");

// Examination elements
const questionCounter = document.getElementById("question-counter");
const timerDisplay = document.getElementById("timer");
const questionText = document.getElementById("question-text");
const optionsContainer = document.getElementById("options-container");

// Result elements
const scoreDisplay = document.getElementById("score");
const percentageDisplay = document.getElementById("percentage");
const resultMessage = document.getElementById("result-message");
const reviewContainer = document.getElementById("review-container");
const questionGrid = document.getElementById("question-grid");


// ==========================================
// 3. Login
// ==========================================
// ==========================================
// Question Navigation Grid
// ==========================================

function displayQuestionGrid() {

    questionGrid.innerHTML = "";

    questions.forEach((question, index) => {

        const button = document.createElement("button");

        button.type = "button";
        button.textContent = index + 1;
        button.classList.add("question-number");

        if (userAnswers[index] !== null) {
            button.classList.add("answered");
        }

        if (currentQuestionIndex === index) {
            button.classList.add("current");
        }

        button.addEventListener("click", () => {

            currentQuestionIndex = index;

            displayQuestion();

        });

        questionGrid.appendChild(button);

    });
}

 loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    studentUsername = usernameInput.value.trim();

    if (!studentUsername || !passwordInput.value.trim()) {
        loginError.textContent = "Please fill in both fields.";
        loginError.hidden = false;
        return;
    }

    loginError.hidden = true;

    loginScreen.hidden = true;
    welcomeScreen.hidden = false;

    document.getElementById("welcome-message").textContent =
        `Welcome, ${studentUsername}!`;
});


// ==========================================
// 4. Start Examination
// ==========================================

 function startExam() {

    loginScreen.hidden = true;
    welcomeScreen.hidden = true;
    resultScreen.hidden = true;
    examScreen.hidden = false;

    currentQuestionIndex = 0;
    userAnswers = new Array(questions.length).fill(null);

    timeRemaining = 20 * 60;
    examSubmitted = false;

    displayQuestion();
    startTimer();
}


// ==========================================
// 5. Display Question
// ==========================================

function displayQuestion() {

    const question = questions[currentQuestionIndex];

    questionCounter.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    questionText.textContent = question.question;

    optionsContainer.innerHTML = "";

    question.options.forEach((option, index) => {

        const label = document.createElement("label");
        label.classList.add("option");

        const radio = document.createElement("input");

        radio.type = "radio";
        radio.name = "answer";
        radio.value = index;

        radio.checked = userAnswers[currentQuestionIndex] === index;

        radio.addEventListener("change", () => {
            selectAnswer(index);
        });

        const text = document.createElement("span");
        text.textContent = option;

        label.append(radio, text);

        optionsContainer.appendChild(label);
    });

    previousBtn.disabled = currentQuestionIndex === 0;

    nextBtn.hidden =
        currentQuestionIndex === questions.length - 1;

    submitBtn.hidden =
        currentQuestionIndex !== questions.length - 1;
        displayQuestionGrid();
}


// ==========================================
// 6. Select Answer
// ==========================================

function selectAnswer(selectedIndex) {

    if (examSubmitted) return;

    userAnswers[currentQuestionIndex] = selectedIndex;

    displayQuestion();
}


// ==========================================
// 7. Navigate Questions
// ==========================================

function nextQuestion() {

    if (currentQuestionIndex < questions.length - 1) {
        currentQuestionIndex++;
        displayQuestion();
    }
}


function previousQuestion() {

    if (currentQuestionIndex > 0) {
        currentQuestionIndex--;
        displayQuestion();
    }
}


// ==========================================
// 8. Countdown Timer
// ==========================================

function startTimer() {

    clearInterval(timerInterval);

    updateTimerDisplay();

    timerInterval = setInterval(() => {

        timeRemaining--;

        updateTimerDisplay();

        if (timeRemaining <= 0) {

            clearInterval(timerInterval);

            alert("Time is up! Your examination will be submitted.");

            submitExam(true);
        }

    }, 1000);
}


function updateTimerDisplay() {

    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;

    timerDisplay.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}


// ==========================================
// 9. Submit Examination
// ==========================================

function submitExam(autoSubmit = false) {

    if (examSubmitted) return;

    const unanswered = userAnswers.filter(
        answer => answer === null
    ).length;

    if (unanswered > 0 && !autoSubmit) {

        const confirmSubmit = confirm(
            `You have ${unanswered} unanswered questions. Are you sure you want to submit?`
        );

        if (!confirmSubmit) return;
    }

    examSubmitted = true;

    clearInterval(timerInterval);

    calculateResults();
}


// ==========================================
// 10. Calculate Results
// ==========================================

function calculateResults() {

    let score = 0;

    questions.forEach((question, index) => {

        if (userAnswers[index] === question.answer) {
            score++;
        }
    });

    const percentage = (score / questions.length) * 100;

    displayResults(score, percentage);
}


// ==========================================
// 11. Display Results
// ==========================================

function displayResults(score, percentage) {

    examScreen.hidden = true;
    resultScreen.hidden = false;

    scoreDisplay.textContent =
        `${studentUsername}, your score: ${score} / ${questions.length}`;

    percentageDisplay.textContent =
        `Percentage: ${percentage.toFixed(1)}%`;

    if (percentage >= 80) {

        resultMessage.textContent =
            "Excellent work! You have a strong general knowledge.";

    } else if (percentage >= 50) {

        resultMessage.textContent =
            "Good effort! Keep practising to improve your score.";

    } else {

        resultMessage.textContent =
            "Keep learning and practising. You can do better next time.";
    }

    displayReview();
}


// ==========================================
// 12. Review Answers
// ==========================================

function displayReview() {

    reviewContainer.innerHTML = "";

    questions.forEach((question, index) => {

        const reviewItem = document.createElement("div");

        const isCorrect =
            userAnswers[index] === question.answer;

        reviewItem.classList.add("review-item");

        reviewItem.classList.add(
            isCorrect ? "correct" : "incorrect"
        );

        const questionHeading = document.createElement("h3");

        questionHeading.textContent =
            `${index + 1}. ${question.question}`;

        const selectedAnswer = document.createElement("p");

        selectedAnswer.textContent =
            `Your answer: ${
                userAnswers[index] === null
                    ? "Not answered"
                    : question.options[userAnswers[index]]
            }`;

        const correctAnswer = document.createElement("p");

        correctAnswer.textContent =
            `Correct answer: ${question.options[question.answer]}`;

        const explanation = document.createElement("p");

        explanation.textContent =
            `Explanation: ${question.explanation}`;

        const status = document.createElement("strong");

        status.textContent =
            isCorrect ? "Correct" : "Incorrect";

        status.style.color =
            isCorrect ? "#16a34a" : "#dc2626";

        reviewItem.append(
            questionHeading,
            selectedAnswer,
            correctAnswer,
            explanation,
            status
        );

        reviewContainer.appendChild(reviewItem);
    });
}


// ==========================================
// 13. Retake Examination
// ==========================================

function retryExam() {

    clearInterval(timerInterval);

    startExam();
}


// ==========================================
// 14. Event Listeners
// ==========================================

startBtn.addEventListener("click", startExam);

nextBtn.addEventListener("click", nextQuestion);

previousBtn.addEventListener("click", previousQuestion);

submitBtn.addEventListener("click", () => submitExam());

retryBtn.addEventListener("click", retryExam);
