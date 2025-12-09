let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = false;
let aiEnabled = false;

const winningConditions = [
    [0,1,2], [3,4,5], [6,7,8], 
    [0,3,6], [1,4,7], [2,5,8], 
    [0,4,8], [2,4,6]
];

const cells = document.querySelectorAll('.cell');
const statusText = document.getElementById('status');
const boardDiv = document.getElementById('board');
const resetBtn = document.getElementById('reset');

document.getElementById("pvp").addEventListener("click", () => startGame(false));
document.getElementById("pvai").addEventListener("click", () => startGame(true));
resetBtn.addEventListener("click", resetGame);

function startGame(ai) {
    aiEnabled = ai;
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    cells.forEach(c => c.textContent = "");
    boardDiv.classList.remove("hidden");
    resetBtn.classList.remove("hidden");

    statusText.textContent = ai ? "Player (X) vs AI (O)" : "Player X's Turn";
}

cells.forEach(cell => {
    cell.addEventListener("click", () => {
        const index = cell.getAttribute("data-index");

        if (!gameActive || board[index] !== "") return;

        makeMove(index);

        if (aiEnabled && gameActive && currentPlayer === "O") {
            setTimeout(aiMove, 500);
        }
    });
});

function makeMove(index) {
    board[index] = currentPlayer;
    cells[index].textContent = currentPlayer;

    checkWinner();

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    if (gameActive) {
        statusText.textContent = currentPlayer === "O" && aiEnabled 
            ? "AI is thinking..." 
            : `Player ${currentPlayer}'s Turn`;
    }
}

function checkWinner() {
    for (let combo of winningConditions) {
        const [a, b, c] = combo;
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            statusText.textContent = `${board[a]} Wins!`;
            gameActive = false;
            return;
        }
    }

    if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";
        gameActive = false;
    }
}

function aiMove() {
    if (!gameActive) return;

    const emptyCells = board.map((v, i) => v === "" ? i : null).filter(v => v !== null);
    const randomIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    makeMove(randomIndex);
}

function resetGame() {
    startGame(aiEnabled);
}
