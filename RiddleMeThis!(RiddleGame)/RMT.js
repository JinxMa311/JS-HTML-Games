const riddles = [
  {
    question: "I speak without a mouth and hear without ears. I have no body, but I come alive with wind. What am I?",
    answers: ["echo"],
    hint: "You might hear me in a canyon or an empty cave."
  },
  {
    question: "The more of me there is, the less you see. What am I?",
    answers: ["darkness", "dark"],
    hint: "Flip a light switch to make me disappear."
  },
  {
    question: "I have cities, but no houses. I have mountains, but no trees. I have water, but no fish. What am I?",
    answers: ["map"],
    hint: "Travelers use me to find their way."
  },
  {
    question: "What has keys that open no locks, space, but no room, and you can enter, but cannot go outside?",
    answers: ["keyboard"],
    hint: "You are likely using one right now."
  },
  {
    question: "What gets wet while drying?",
    answers: ["towel"],
    hint: "You reach for this right after a shower."
  }
];

let currentIndex = 0;
let score = 0;

// DOM Elements
const riddleText = document.getElementById("riddle-text");
const hintText = document.getElementById("hint-text");
const scoreDisplay = document.getElementById("score-display");
const guessForm = document.getElementById("guess-form");
const guessInput = document.getElementById("guess-input");
const feedback = document.getElementById("feedback");
const hintBtn = document.getElementById("hint-btn");
const skipBtn = document.getElementById("skip-btn");
const restartBtn = document.getElementById("restart-btn");

function loadRiddle() {
  const current = riddles[currentIndex];
  riddleText.textContent = current.question;
  hintText.textContent = `Hint: ${current.hint}`;
  hintText.classList.add("hidden");
  feedback.textContent = "";
  feedback.className = "";
  guessInput.value = "";
  guessInput.focus();
  updateScore();
}

function updateScore() {
  scoreDisplay.textContent = `Score: ${score} / ${riddles.length}`;
}

// Strips spaces, punctuation, and leading "a", "an", or "the"
function normalizeText(str) {
  return str
    .toLowerCase()
    .trim()
    .replace(/^(a|an|the)\s+/i, "")
    .replace(/[^\w\s]/g, "");
}

function nextRiddle() {
  currentIndex++;
  if (currentIndex < riddles.length) {
    loadRiddle();
  } else {
    endGame();
  }
}

function endGame() {
  updateScore();
  riddleText.textContent = `Game Over! You solved ${score} out of ${riddles.length} riddles.`;
  hintText.classList.add("hidden");
  guessForm.classList.add("hidden");
  feedback.textContent = "";
  restartBtn.classList.remove("hidden");
}

// Event Listeners
guessForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const userGuess = normalizeText(guessInput.value);
  const validAnswers = riddles[currentIndex].answers;

  if (validAnswers.includes(userGuess)) {
    score++;
    feedback.textContent = "Correct!";
    feedback.className = "correct";
    setTimeout(nextRiddle, 900);
  } else {
    feedback.textContent = "Not quite—try again!";
    feedback.className = "wrong";
    guessInput.select();
  }
});

hintBtn.addEventListener("click", () => {
  hintText.classList.remove("hidden");
});

skipBtn.addEventListener("click", () => {
  const answer = riddles[currentIndex].answers[0];
  feedback.textContent = `Skipped! The answer was "${answer}".`;
  feedback.className = "wrong";
  setTimeout(nextRiddle, 1300);
});

restartBtn.addEventListener("click", () => {
  currentIndex = 0;
  score = 0;
  guessForm.classList.remove("hidden");
  restartBtn.classList.add("hidden");
  loadRiddle();
});

// Start game
loadRiddle();
