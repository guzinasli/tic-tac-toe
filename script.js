const board = document.getElementById('board');
const message = document.getElementById('message');
const restartBtn = document.getElementById('restart');
const timerDisplay = document.getElementById('timer');
const championImage = document.getElementById('champion-image');

// Create audio element for victory sound
const victorySound = new Audio('sound.mp3');

let cells = [];
let currentPlayer = 'X';
let gameActive = true;
let timer;
let timeLeft = 30;

// Rastgele neon renkler oluştur
function getRandomNeonColor() {
  const neonColors = ['#f0f', '#0ff', '#ff0', '#0f0', '#f80', '#08f'];
  return neonColors[Math.floor(Math.random() * neonColors.length)];
}

let xColor = getRandomNeonColor();
let oColor = getRandomNeonColor();
while (oColor === xColor) {
  oColor = getRandomNeonColor();
}

function startGame() {
  board.innerHTML = '';
  cells = [];
  currentPlayer = 'X';
  gameActive = true;
  message.classList.add('hidden');
  championImage.classList.add('hidden');
  xColor = getRandomNeonColor();
  oColor = getRandomNeonColor();
  while (oColor === xColor) {
    oColor = getRandomNeonColor();
  }
  timeLeft = 30;
  timerDisplay.textContent = `Süre: ${timeLeft}`;
  clearInterval(timer);
  timer = setInterval(updateTimer, 1000);

  for (let i = 0; i < 9; i++) {
    const cell = document.createElement('div');
    cell.classList.add('cell');
    cell.dataset.index = i;
    cell.addEventListener('click', handleClick);
    board.appendChild(cell);
    cells.push(cell);
  }
}

function updateTimer() {
  timeLeft--;
  timerDisplay.textContent = `Süre: ${timeLeft}`;
  if (timeLeft <= 0) {
    clearInterval(timer);
    gameActive = false;
    message.textContent = 'Süre doldu!';
    message.classList.remove('hidden');
  }
}

function handleClick(e) {
  const cell = e.target;
  if (!gameActive || cell.textContent !== '') return;

  cell.textContent = currentPlayer;
  cell.style.color = currentPlayer === 'X' ? xColor : oColor;

  if (checkWinner()) {
    gameActive = false;
    clearInterval(timer);
    message.textContent = 'Tebrikler Şampiyon!';
    message.classList.remove('hidden');
    championImage.classList.remove('hidden');
    victorySound.play().catch(e => console.log('Ses çalınamadı:', e));
  } else if (cells.every(cell => cell.textContent !== '')) {
    gameActive = false;
    clearInterval(timer);
    message.textContent = 'Berabere!';
    message.classList.remove('hidden');
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
  }
}

function checkWinner() {
  const winCombos = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
  ];

  return winCombos.some(combo => {
    const [a, b, c] = combo;
    return (
      cells[a].textContent &&
      cells[a].textContent === cells[b].textContent &&
      cells[a].textContent === cells[c].textContent
    );
  });
}

restartBtn.addEventListener('click', startGame);

startGame();
