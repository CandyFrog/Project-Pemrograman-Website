const statusDisplay = document.querySelector('.game--status');
const cells = document.querySelectorAll('.cell');
const canvas = document.getElementById('win-line');
const ctx = canvas.getContext('2d');

// Set canvas size
canvas.width = 306; // 3 * 100px + 3 * 2px border = 306px
canvas.height = 306;

let gameActive = true;
let currentPlayer = "X";
let gameState = ["", "", "", "", "", "", "", "", ""];

const winningMessage = () => `🎉 Player ${currentPlayer} has won!`;
const drawMessage = () => `🤝 It's a draw!`;
const currentPlayerTurn = () => `🌀 It's ${currentPlayer}'s turn`;

statusDisplay.innerHTML = currentPlayerTurn();

const winningConditions = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diagonals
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
        return;
    }

    let roundDraw = !gameState.includes("");
    if (roundDraw) {
        statusDisplay.innerHTML = drawMessage();
        gameActive = false;
        return;
    }

    handlePlayerChange();
}

function handleCellClick(e) {
    const clickedCell = e.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

    if (gameState[clickedCellIndex] !== "" || !gameActive) return;

    handleCellPlayed(clickedCell, clickedCellIndex);
    handleResultValidation();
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