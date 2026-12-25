// ===============================
// CONNECT FOUR GAME
// PART 1
// ===============================

const ROWS = 6;
const COLS = 7;

let board = [];
let currentPlayer = 1; // 1 = Red, 2 = Yellow
let gameOver = false;

const boardElement = document.getElementById("board");
const statusElement = document.getElementById("status");
const restartBtn = document.getElementById("restart");

// ===============================
// INITIALIZE BOARD
// ===============================

function initializeBoard() {

    board = [];

    boardElement.innerHTML = "";

    for (let row = 0; row < ROWS; row++) {

        board[row] = [];

        for (let col = 0; col < COLS; col++) {

            board[row][col] = 0;

            const cell = document.createElement("div");

            cell.classList.add("cell");

            cell.dataset.row = row;
            cell.dataset.col = col;

            cell.addEventListener("click", () => {

                if (!gameOver) {

                    dropPiece(col);

                }

            });

            boardElement.appendChild(cell);

        }

    }

}

// ===============================
// DRAW BOARD
// ===============================

function drawBoard() {

    const cells = document.querySelectorAll(".cell");

    cells.forEach(cell => {

        const row = parseInt(cell.dataset.row);
        const col = parseInt(cell.dataset.col);

        cell.classList.remove("red");
        cell.classList.remove("yellow");

        if (board[row][col] === 1) {

            cell.classList.add("red");

        }

        else if (board[row][col] === 2) {

            cell.classList.add("yellow");

        }

    });

}

// ===============================
// DROP PIECE
// ===============================

function dropPiece(col) {

    for (let row = ROWS - 1; row >= 0; row--) {

        if (board[row][col] === 0) {

            board[row][col] = currentPlayer;

            drawBoard();

            // Check winner
            if (checkWinner(row, col)) {

                gameOver = true;

                statusElement.innerHTML =
                    currentPlayer === 1
                    ? "🔴 Red Wins!"
                    : "🟡 Yellow Wins!";

                return;

            }

            // Check draw
            if (isBoardFull()) {

                gameOver = true;

                statusElement.innerHTML = "It's a Draw!";

                return;

            }

            // Switch player

            currentPlayer = currentPlayer === 1 ? 2 : 1;

            statusElement.innerHTML =
                currentPlayer === 1
                ? "🔴 Red Player's Turn"
                : "🟡 Yellow Player's Turn";

            return;

        }

    }

}

// ===============================
// RESTART
// ===============================

restartBtn.addEventListener("click", () => {

    currentPlayer = 1;

    gameOver = false;

    statusElement.innerHTML = "🔴 Red Player's Turn";

    initializeBoard();

});

// ===============================
// PLACEHOLDER FUNCTIONS
// (Implemented in Part 2)
// ===============================

function checkWinner(row, col) {

    return false;

}

function isBoardFull() {

    return false;

}

// ===============================
// START GAME
// ===============================

initializeBoard();
// ===============================
// CONNECT FOUR GAME
// PART 2
// ===============================

// Check if the board is completely filled
function isBoardFull() {

    for (let row = 0; row < ROWS; row++) {

        for (let col = 0; col < COLS; col++) {

            if (board[row][col] === 0) {

                return false;

            }

        }

    }

    return true;

}

// ===============================
// CHECK WINNER
// ===============================

function checkWinner(row, col) {

    return (

        checkDirection(row, col, 0, 1) ||   // Horizontal

        checkDirection(row, col, 1, 0) ||   // Vertical

        checkDirection(row, col, 1, 1) ||   // Diagonal (\)

        checkDirection(row, col, 1, -1)     // Diagonal (/)

    );

}

// ===============================
// CHECK ONE DIRECTION
// ===============================

function checkDirection(row, col, rowDir, colDir) {

    let count = 1;

    // Forward Direction

    let r = row + rowDir;

    let c = col + colDir;

    while (

        r >= 0 &&
        r < ROWS &&
        c >= 0 &&
        c < COLS &&
        board[r][c] === currentPlayer

    ) {

        count++;

        r += rowDir;

        c += colDir;

    }

    // Backward Direction

    r = row - rowDir;

    c = col - colDir;

    while (

        r >= 0 &&
        r < ROWS &&
        c >= 0 &&
        c < COLS &&
        board[r][c] === currentPlayer

    ) {

        count++;

        r -= rowDir;

        c -= colDir;

    }

    return count >= 4;

}