const SEQUENCE_LENGTH = 4;
const MAX_ATTEMPTS = 10;

let secretSequence = [];
let attemptsLeft = MAX_ATTEMPTS;

const guessInput = document.getElementById("guess-input");
const submitBtn = document.getElementById("submit-btn");
const restartBtn = document.getElementById("restart-btn");
const messageEl = document.getElementById("message");
const attemptsEl = document.getElementById("attempts-left");
const historyList = document.getElementById("history-list");

// Generate a random 4-digit array
function generateSequence() {
  const seq = [];
  for (let i = 0; i < SEQUENCE_LENGTH; i++) {
    seq.push(Math.floor(Math.random() * 10));
  }
  return seq;
}

// Initialize or reset the game
function initGame() {
  secretSequence = generateSequence();
  attemptsLeft = MAX_ATTEMPTS;
  attemptsEl.textContent = attemptsLeft;
  historyList.innerHTML = "";
  messageEl.textContent = "";
  messageEl.className = "message";
  guessInput.value = "";
  guessInput.disabled = false;
  submitBtn.disabled = false;
  restartBtn.classList.add("hidden");
  guessInput.focus();
}

// Compare user's guess with the secret sequence
function evaluateGuess(guessArray) {
  let exactMatches = 0;
  let partialMatches = 0;

  const secretCopy = [...secretSequence];
  const guessCopy = [...guessArray];

  // First pass: check for exact position matches
  for (let i = 0; i < SEQUENCE_LENGTH; i++) {
    if (guessCopy[i] === secretCopy[i]) {
      exactMatches++;
      secretCopy[i] = null;
      guessCopy[i] = null;
    }
  }

  // Second pass: check for right digits in the wrong position
  for (let i = 0; i < SEQUENCE_LENGTH; i++) {
    if (guessCopy[i] !== null) {
      const foundIndex = secretCopy.indexOf(guessCopy[i]);
      if (foundIndex !== -1) {
        partialMatches++;
        secretCopy[foundIndex] = null;
      }
    }
  }

  return { exactMatches, partialMatches };
}

function handleGuess() {
  const rawValue = guessInput.value.trim();

  // Validate 4-digit numeric input
  if (!/^\d{4}$/.test(rawValue)) {
    messageEl.textContent = "Please enter exactly 4 digits (0–9).";
    return;
  }

  messageEl.textContent = "";
  const guessArray = rawValue.split("").map(Number);
  const { exactMatches, partialMatches } = evaluateGuess(guessArray);

  attemptsLeft--;
  attemptsEl.textContent = attemptsLeft;

  // Log attempt to history
  const listItem = document.createElement("li");
  listItem.innerHTML = `
    <span class="guess-code">${rawValue}</span>
    <span>🎯 ${exactMatches} Exact | 🔄 ${partialMatches} Wrong Spot</span>
  `;
  historyList.prepend(listItem);

  // Check win/loss conditions
  if (exactMatches === SEQUENCE_LENGTH) {
    endGame(true);
  } else if (attemptsLeft === 0) {
    endGame(false);
  } else {
    guessInput.value = "";
    guessInput.focus();
  }
}

function endGame(won) {
  guessInput.disabled = true;
  submitBtn.disabled = true;
  restartBtn.classList.remove("hidden");

  if (won) {
    messageEl.textContent = `You cracked the code (${secretSequence.join("")})!`;
    messageEl.classList.add("win");
  } else {
    messageEl.textContent = `Game Over! The code was ${secretSequence.join("")}.`;
  }
}

// Event Listeners
submitBtn.addEventListener("click", handleGuess);
restartBtn.addEventListener("click", initGame);
guessInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleGuess();
});

// Start game on load
initGame();
