const GRID_SIZE = 30;
const INITIAL_SPEED = 140;
const MIN_SPEED = 10;
const SPEED_STEP = 5;

const board = document.getElementById('board');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const scoreValue = document.getElementById('scoreValue');

const cells = [];
for (let y = 0; y < GRID_SIZE; y += 1) {
  for (let x = 0; x < GRID_SIZE; x += 1) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.dataset.x = String(x);
    cell.dataset.y = String(y);
    board.appendChild(cell);
    cells.push(cell);
  }
}

const state = {
  snake: [],
  direction: { x: 1, y: 0 },
  nextDirection: { x: 1, y: 0 },
  food: { x: 0, y: 0 },
  score: 0,
  speed: INITIAL_SPEED,
  gameInterval: null,
  isRunning: false,
  isPaused: false,
};

function createInitialSnake() {
  return [
    { x: 2, y: 0 },
    { x: 1, y: 0 },
    { x: 0, y: 0 },
  ];
}

function positionsEqual(a, b) {
  return a.x === b.x && a.y === b.y;
}

function randomCell() {
  return {
    x: Math.floor(Math.random() * GRID_SIZE),
    y: Math.floor(Math.random() * GRID_SIZE),
  };
}

function generateFood() {
  let food = randomCell();
  while (state.snake.some(segment => positionsEqual(segment, food))) {
    food = randomCell();
  }
  state.food = food;
}

function updateScore() {
  scoreValue.textContent = String(state.score);
}

function clearIntervalIfNeeded() {
  if (state.gameInterval !== null) {
    clearInterval(state.gameInterval);
    state.gameInterval = null;
  }
}

function startLoop() {
  clearIntervalIfNeeded();
  state.gameInterval = setInterval(gameTick, state.speed);
  state.isRunning = true;
  state.isPaused = false;
  pauseBtn.textContent = 'Pause';
}

function resetGame() {
  clearIntervalIfNeeded();
  state.snake = createInitialSnake();
  state.direction = { x: 1, y: 0 };
  state.nextDirection = { x: 1, y: 0 };
  state.score = 0;
  state.speed = INITIAL_SPEED;
  state.isRunning = true;
  state.isPaused = false;
  updateScore();
  generateFood();
  render();
  startLoop();
}

function pauseOrResumeGame() {
  if (!state.isRunning) {
    return;
  }

  if (state.isPaused) {
    startLoop();
    return;
  }

  clearIntervalIfNeeded();
  state.isPaused = true;
  pauseBtn.textContent = 'Resume';
}

function endGame() {
  clearIntervalIfNeeded();
  state.isRunning = false;
  state.isPaused = false;
  pauseBtn.textContent = 'Pause';
  alert('Game Over');
}

function applyQueuedDirection() {
  const current = state.direction;
  const next = state.nextDirection;
  const isOpposite = next.x === -current.x && next.y === -current.y;
  if (!isOpposite) {
    state.direction = next;
  }
}

function gameTick() {
  applyQueuedDirection();

  const head = state.snake[0];
  const nextHead = {
    x: (head.x + state.direction.x + GRID_SIZE) % GRID_SIZE,
    y: (head.y + state.direction.y + GRID_SIZE) % GRID_SIZE,
  };

  const willGrow = positionsEqual(nextHead, state.food);
  const bodyToCheck = willGrow ? state.snake : state.snake.slice(0, -1);

  if (bodyToCheck.some(segment => positionsEqual(segment, nextHead))) {
    endGame();
    return;
  }

  state.snake.unshift(nextHead);

  if (willGrow) {
    state.score += 1;
    state.speed = Math.max(MIN_SPEED, state.speed - SPEED_STEP);
    updateScore();
    generateFood();
    startLoop();
    render();
    return;
  }

  state.snake.pop();
  render();
}

function render() {
  for (const cell of cells) {
    cell.classList.remove('snake', 'food');
  }

  for (const segment of state.snake) {
    const index = segment.y * GRID_SIZE + segment.x;
    cells[index].classList.add('snake');
  }

  const foodIndex = state.food.y * GRID_SIZE + state.food.x;
  cells[foodIndex].classList.add('food');
}

function handleKeyDown(event) {
  if (!state.isRunning) {
    return;
  }

  const { key } = event;
  const directions = {
    ArrowUp: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 },
  };

  if (directions[key]) {
    event.preventDefault();
    state.nextDirection = directions[key];
  }
}

startBtn.addEventListener('click', resetGame);
pauseBtn.addEventListener('click', pauseOrResumeGame);
document.addEventListener('keydown', handleKeyDown);

updateScore();
generateFood();
render();
