const cells = document.querySelectorAll(".cell");
const message = document.getElementById("message");
const resetBtn = document.getElementById("reset");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let isGameActive = true;

// all winning conditions
const winConditions = [
    [0,1,2], [3,4,5], [6,7,8],  // rows
    [0,3,6], [1,4,7], [2,5,8],  // columns
    [0,4,8], [2,4,6]            // diagonals
];

function handleCellClick(e) {
    const index = e.target.getAttribute("data-index");

    if (board[index] !== "" || !isGameActive) return;

    board[index] = currentPlayer;
    e.target.textContent = currentPlayer;
    
    checkResult();

    currentPlayer = currentPlayer === "X" ? "O" : "X";
}

function checkResult() {
    let roundWin = false;

    for (let condition of winConditions) {
        const [a, b, c] = condition;
        
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            roundWin = true;
            break;
        }
    }

    if (roundWin) {
        message.textContent = `${currentPlayer} Wins!`;
        isGameActive = false;
    } else if (!board.includes("")) {
        message.textContent = "It's a Draw!";
        isGameActive = false;
    } else {
        message.textContent = `Turn: ${currentPlayer}`;
    }
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    isGameActive = true;
    currentPlayer = "X";
    message.textContent = "";
    cells.forEach(cell => cell.textContent = "");
}

cells.forEach(cell => cell.addEventListener("click", handleCellClick));
resetBtn.addEventListener("click", resetGame);

// Initialize message
message.textContent = `Turn: ${currentPlayer}`;