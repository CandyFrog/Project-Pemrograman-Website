const statusDisplay = document.querySelector('.game--status');
const cells = document.querySelectorAll('.cell');
const canvas = document.getElementById('win-line');
const ctx = canvas.getContext('2d');

// Set canvas size
canvas.width = 306; // 3 * 100px + 3 * 2px border = 306px
canvas.height = 306;

let gameActive = true;
let currentPlayer = "X"; // Player always X, AI always O
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningMessage = () => `🎉 ${currentPlayer === "X" ? "You" : "AI"} won!`;
const drawMessage = () => `🤝 It's a draw!`;
const currentPlayerTurn = () => `🌀 It's ${currentPlayer === "X" ? "Your" : "AI's"} turn`;

statusDisplay.innerHTML = currentPlayerTurn();

const winningConditions = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

function drawWinLine(index) {
    const cellSize = 102; // 100px + 2px border
    const offset = cellSize / 2;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = "#ffcc00";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.beginPath();

    switch (index) {
        case 0: // baris 1 (row 1)
            ctx.moveTo(15, offset);
            ctx.lineTo(canvas.width - 15, offset);
            break;
        case 1: // baris 2 (row 2)
            ctx.moveTo(15, offset + cellSize);
            ctx.lineTo(canvas.width - 15, offset + cellSize);
            break;
        case 2: // baris 3 (row 3)
            ctx.moveTo(15, offset + cellSize * 2);
            ctx.lineTo(canvas.width - 15, offset + cellSize * 2);
            break;
        case 3: // kolom 1 (column 1)
            ctx.moveTo(offset, 15);
            ctx.lineTo(offset, canvas.height - 15);
            break;
        case 4: // kolom 2 (column 2)
            ctx.moveTo(offset + cellSize, 15);
            ctx.lineTo(offset + cellSize, canvas.height - 15);
            break;
        case 5: // kolom 3 (column 3)
            ctx.moveTo(offset + cellSize * 2, 15);
            ctx.lineTo(offset + cellSize * 2, canvas.height - 15);
            break;
        case 6: // diagonal kiri atas → kanan bawah
            ctx.moveTo(15, 15);
            ctx.lineTo(canvas.width - 15, canvas.height - 15);
            break;
        case 7: // diagonal kanan atas → kiri bawah
            ctx.moveTo(canvas.width - 15, 15);
            ctx.lineTo(15, canvas.height - 15);
            break;
    }

    ctx.stroke();
}

function handleCellPlayed(clickedCell, clickedCellIndex) {
    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.innerHTML = currentPlayer;
}

function handlePlayerChange() {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusDisplay.innerHTML = currentPlayerTurn();
}

function handleResultValidation() {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];
        if (gameState[a] === "" || gameState[b] === "" || gameState[c] === "") continue;
        if (gameState[a] === gameState[b] && gameState[b] === gameState[c]) {
            roundWon = true;
            drawWinLine(i);
            break;
        }
    }

    if (roundWon) {
        statusDisplay.innerHTML = winningMessage();
        gameActive = false;
        return true;
    }

    let roundDraw = !gameState.includes("");
    if (roundDraw) {
        statusDisplay.innerHTML = drawMessage();
        gameActive = false;
        return true;
    }

    return false;
}

function aiMove() {
    if (!gameActive) return;
    let emptyCells = gameState.map((val, idx) => val === "" ? idx : null).filter(v => v !== null);
    if (emptyCells.length === 0) return;

    // AI pilih random cell (bisa dikembangin minimax)
    let choice = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    gameState[choice] = "O";
    cells[choice].innerHTML = "O";

    if (!handleResultValidation()) {
        handlePlayerChange();
    }
}

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

    if (gameState[clickedCellIndex] !== "" || !gameActive || currentPlayer !== "X") return;

    handleCellPlayed(clickedCell, clickedCellIndex);

    if (!handleResultValidation()) {
        handlePlayerChange();
        setTimeout(aiMove, 500); // delay biar AI kayak mikir
    }
}

function handleRestartGame() {
    gameActive = true;
    currentPlayer = "X";
    gameState = ["", "", "", "", "", "", "", "", ""];
    statusDisplay.innerHTML = currentPlayerTurn();
    cells.forEach(cell => cell.innerHTML = "");
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

cells.forEach(cell => cell.addEventListener('click', handleCellClick));