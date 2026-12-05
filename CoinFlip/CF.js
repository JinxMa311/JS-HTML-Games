const coin = document.getElementById('coin');
const flipBtn = document.getElementById('flip-btn');
const resetBtn = document.getElementById('reset-btn');
const headsCountEl = document.getElementById('heads-count');
const tailsCountEl = document.getElementById('tails-count');
const resultText = document.getElementById('result-text');

let heads = 0;
let tails = 0;
let isFlipping = false;

function flipCoin() {
  if (isFlipping) return;
  isFlipping = true;
  flipBtn.disabled = true;
  resultText.textContent = 'Flipping...';

  // Reset animation so it can replay cleanly
  coin.style.animation = 'none';

  // 0 = Heads, 1 = Tails
  const isHeads = Math.random() < 0.5;

  setTimeout(() => {
    if (isHeads) {
      coin.style.animation = 'spin-heads 2s forwards';
    } else {
      coin.style.animation = 'spin-tails 2s forwards';
    }
  }, 50);

  // Update stats after the 2-second animation completes
  setTimeout(() => {
    if (isHeads) {
      heads++;
      resultText.textContent = 'Result: Heads!';
    } else {
      tails++;
      resultText.textContent = 'Result: Tails!';
    }
    
    updateStats();
    isFlipping = false;
    flipBtn.disabled = false;
  }, 2050);
}

function updateStats() {
  headsCountEl.textContent = `Heads: ${heads}`;
  tailsCountEl.textContent = `Tails: ${tails}`;
}

function resetGame() {
  if (isFlipping) return;
  coin.style.animation = 'none';
  heads = 0;
  tails = 0;
  updateStats();
  resultText.textContent = 'Click "Flip Coin" to start!';
}

flipBtn.addEventListener('click', flipCoin);
coin.addEventListener('click', flipCoin);
resetBtn.addEventListener('click', resetGame);
