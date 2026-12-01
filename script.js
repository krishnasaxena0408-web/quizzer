const questions = [
  { question: "What does CPU stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Control Processing User"], answer: 0 },
  { question: "Which language is used to structure a web page?", options: ["CSS", "HTML", "Python", "SQL"], answer: 1 },
  { question: "Which technology is mainly used to style a web page?", options: ["HTML", "Java", "CSS", "C++"], answer: 2 },
  { question: "Which of these is a JavaScript data type?", options: ["Number", "Website", "Browser", "Keyboard"], answer: 0 },
  { question: "Which symbol is commonly used for a single-line comment in JavaScript?", options: ["<!-- -->", "**", "//", "##"], answer: 2 },
  { question: "What does RAM stand for?", options: ["Read Access Memory", "Random Access Memory", "Run All Memory", "Read All Machine"], answer: 1 },
  { question: "Which HTML tag creates a hyperlink?", options: ["<link>", "<a>", "<href>", "<url>"], answer: 1 },
  { question: "Which method selects an element by its ID in JavaScript?", options: ["document.getElementById()", "document.getClass()", "window.getID()", "document.query()"], answer: 0 },
  { question: "What is the purpose of Git?", options: ["Image editing", "Version control", "Web browsing", "Database hosting"], answer: 1 },
  { question: "Which AWS service can host a static website?", options: ["Amazon RDS", "Amazon S3", "Amazon SQS", "Amazon EC2 only"], answer: 1 }
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const questionText = document.getElementById("question-text");
const optionsBox = document.getElementById("options");
const feedback = document.getElementById("feedback");
const questionCount = document.getElementById("question-count");
const scorePreview = document.getElementById("score-preview");
const progressBar = document.getElementById("progress-bar");

let currentQuestion = 0;
let selectedAnswers = [];

function startQuiz() {
  currentQuestion = 0;
  selectedAnswers = Array(questions.length).fill(null);
  startScreen.classList.add("hidden");
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  showQuestion();
}

function showQuestion() {
  const item = questions[currentQuestion];
  questionText.textContent = item.question;
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  scorePreview.textContent = `Answered: ${selectedAnswers.filter(a => a !== null).length}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  optionsBox.innerHTML = "";
  feedback.textContent = "";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.textContent = option;
    if (selectedAnswers[currentQuestion] === index) button.classList.add("selected");
    button.addEventListener("click", () => selectAnswer(index));
    optionsBox.appendChild(button);
  });

  document.getElementById("prev-btn").disabled = currentQuestion === 0;
  document.getElementById("next-btn").textContent =
    currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next";
}

function selectAnswer(index) {
  selectedAnswers[currentQuestion] = index;
  const correct = questions[currentQuestion].answer;
  showQuestion();
  const buttons = optionsBox.querySelectorAll(".option");
  buttons[correct].classList.add("correct");
  if (index !== correct) buttons[index].classList.add("wrong");
  feedback.textContent = index === correct ? "Correct answer!" : "Not quite. The correct answer is highlighted.";
  scorePreview.textContent = `Answered: ${selectedAnswers.filter(a => a !== null).length}`;
}

function changeQuestion(step) {
  const nextIndex = currentQuestion + step;
  if (nextIndex < 0 || nextIndex >= questions.length) return;
  currentQuestion = nextIndex;
  showQuestion();
}

function finishQuiz() {
  const score = questions.reduce((total, question, index) =>
    total + (selectedAnswers[index] === question.answer ? 1 : 0), 0);
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  document.getElementById("final-score").textContent = `${score}/${questions.length}`;
  document.getElementById("result-detail").textContent =
    `You answered ${selectedAnswers.filter(a => a !== null).length} out of ${questions.length} questions.`;
  document.getElementById("result-message").textContent =
    score >= 8 ? "Excellent work!" : score >= 5 ? "Good effort!" : "Keep practising!";
}

document.getElementById("start-btn").addEventListener("click", startQuiz);
document.getElementById("prev-btn").addEventListener("click", () => changeQuestion(-1));
document.getElementById("next-btn").addEventListener("click", () => {
  if (currentQuestion === questions.length - 1) finishQuiz();
  else changeQuestion(1);
});
document.getElementById("restart-btn").addEventListener("click", startQuiz);
