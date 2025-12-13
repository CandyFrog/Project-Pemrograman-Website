// Snake Game JavaScript

let canvas = document.getElementById("game");
let ctx = canvas.getContext("2d");  

// Snake axis
class SnakePart {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }
}

// Game variables
let speed = 7;
let tileCount = 20;
let tileSize = canvas.width / tileCount - 2;

// Snake position
let headX = 10;
let headY = 10;
let snakeParts = [];
let tailLength = 2;

// Apple position
let appleX = 5;
let appleY = 5;

// Movement
let inputsXVelocity = 0;
let inputsYVelocity = 0;
let xVelocity = 0;
let yVelocity = 0;

// Score
let score = 0;

// Sound (optional - will fail gracefully if file doesn't exist)
let gulpSound;
try {
  gulpSound = new Audio("../../sound/gulp.mp3");
} catch (e) {
  console.log("Sound file not found, continuing without sound");
}

// Game loop
function drawGame() {
  xVelocity = inputsXVelocity;
  yVelocity = inputsYVelocity;

  changeSnakePosition();
  let result = isGameOver();
  if (result) {
    return;
  }

  clearScreen();

  checkAppleCollision();
  drawApple();
  drawSnake();
  drawScore();

  // Increase speed based on score
  if (score > 5) {
    speed = 9;
  }
  if (score > 10) {
    speed = 11;
  }

  setTimeout(drawGame, 1000 / speed);
}

function isGameOver() {
  let gameOver = false;

  if (yVelocity === 0 && xVelocity === 0) {
    return false;
  }

  // Check walls collision
  if (headX < 0) {
    gameOver = true;
  } else if (headX === tileCount) {
    gameOver = true;
  } else if (headY < 0) {
    gameOver = true;
  } else if (headY === tileCount) {
    gameOver = true;
  }

  // Check self collision
  for (let i = 0; i < snakeParts.length; i++) {
    let part = snakeParts[i];
    if (part.x === headX && part.y === headY) {
      gameOver = true;
      break;
    }
  }

  if (gameOver) {
    ctx.fillStyle = "white";
    ctx.font = "50px Verdana";

    // Create gradient for game over text
    var gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
    gradient.addColorStop("0", "magenta");
    gradient.addColorStop("0.5", "blue");
    gradient.addColorStop("1.0", "red");
    ctx.fillStyle = gradient;

    ctx.fillText("Game Over!", canvas.width / 6.5, canvas.height / 2);
  }

  return gameOver;
}

function drawScore() {
  ctx.fillStyle = "white";
  ctx.font = "10px Verdana";
  ctx.fillText("Score " + score, canvas.width - 50, 10);
}

function clearScreen() {
  ctx.fillStyle = "black";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
}

function drawSnake() {
  // Draw snake body
  ctx.fillStyle = "green";
  for (let i = 0; i < snakeParts.length; i++) {
    let part = snakeParts[i];
    ctx.fillRect(part.x * tileCount, part.y * tileCount, tileSize, tileSize);
  }

  // Add new head position
  snakeParts.push(new SnakePart(headX, headY));
  
  // Remove tail parts if longer than allowed
  while (snakeParts.length > tailLength) {
    snakeParts.shift();
  }

  // Draw snake head
  ctx.fillStyle = "orange";
  ctx.fillRect(headX * tileCount, headY * tileCount, tileSize, tileSize);
}

function changeSnakePosition() {
  headX = headX + xVelocity;
  headY = headY + yVelocity;
}

function drawApple() {
  ctx.fillStyle = "red";
  ctx.fillRect(appleX * tileCount, appleY * tileCount, tileSize, tileSize);
}

function checkAppleCollision() {
  if (appleX === headX && appleY === headY) {
    appleX = Math.floor(Math.random() * tileCount);
    appleY = Math.floor(Math.random() * tileCount);
    tailLength++;
    score++;
    
    // Play sound if available
    if (gulpSound) {
      try {
        gulpSound.play();
      } catch (e) {
        console.log("Could not play sound");
      }
    }
  }
}

// Keyboard controls
function keyDown(event) {
  // Up (Arrow Up or W)
  if (event.keyCode == 38 || event.keyCode == 87) {
    if (inputsYVelocity == 1) return;
    inputsYVelocity = -1;
    inputsXVelocity = 0;
  }

  // Down (Arrow Down or S)
  if (event.keyCode == 40 || event.keyCode == 83) {
    if (inputsYVelocity == -1) return;
    inputsYVelocity = 1;
    inputsXVelocity = 0;
  }

  // Left (Arrow Left or A)
  if (event.keyCode == 37 || event.keyCode == 65) {
    if (inputsXVelocity == 1) return;
    inputsYVelocity = 0;
    inputsXVelocity = -1;
  }

  // Right (Arrow Right or D)
  if (event.keyCode == 39 || event.keyCode == 68) {
    if (inputsXVelocity == -1) return;
    inputsYVelocity = 0;
    inputsXVelocity = 1;
  }
}

function restartGame() {
  // Reset snake position
  headX = 10;
  headY = 10;
  snakeParts = [];
  tailLength = 2;
  
  // Reset movement
  xVelocity = 0;
  yVelocity = 0;
  inputsXVelocity = 0;
  inputsYVelocity = 0;
  
  // Reset score and speed
  score = 0;
  speed = 7;

  // Start game loop again
  drawGame();
}

function goInstruction() {
  window.location.href = './instruction/snake-instruction.html';
}

function goHome() {
  window.location.href = '../../index.html';
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
  // Initialize canvas after DOM is loaded
  canvas = document.getElementById("game");
  ctx = canvas.getContext("2d");
  
  // Add button event listeners
  document.getElementById('restart-btn').addEventListener('click', restartGame);
  document.getElementById('instruction-btn').addEventListener('click', goInstruction);
  document.getElementById('home-btn').addEventListener('click', goHome);
  
  // Add keyboard event listener
  document.body.addEventListener("keydown", keyDown);
  
  // Start the game
  drawGame();
});