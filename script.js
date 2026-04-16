const cells = document.querySelectorAll('.cell');
const statusText = document.querySelector('#statusText');
const resetBtn = document.querySelector('#resetBtn');
const modalResetBtn = document.querySelector('#modalResetBtn');
const winModal = document.querySelector('#winModal');
const winnerText = document.querySelector('#winnerText');

const winConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

let options = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let running = false;

initializeGame();

function initializeGame() {
    cells.forEach(cell => cell.addEventListener('click', cellClicked));
    resetBtn.addEventListener('click', restartGame);
    modalResetBtn.addEventListener('click', restartGame);
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
    updateStatusClasses();
    running = true;
}

function cellClicked() {
    const cellIndex = this.getAttribute('data-index');

    if (options[cellIndex] != "" || !running) {
        return;
    }

    updateCell(this, cellIndex);
    checkWinner();
}

function updateCell(cell, index) {
    options[index] = currentPlayer;
    cell.textContent = currentPlayer;
    cell.classList.add(currentPlayer.toLowerCase());
}

function changePlayer() {
    currentPlayer = (currentPlayer == "X") ? "O" : "X";
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
    updateStatusClasses();
}

function updateStatusClasses() {
    if (currentPlayer === "X") {
        statusText.classList.add('x-active');
        statusText.classList.remove('o-active');
    } else {
        statusText.classList.add('o-active');
        statusText.classList.remove('x-active');
    }
}

function checkWinner() {
    let roundWon = false;
    let winningCells = [];

    for (let i = 0; i < winConditions.length; i++) {
        const condition = winConditions[i];
        const cellA = options[condition[0]];
        const cellB = options[condition[1]];
        const cellC = options[condition[2]];

        if (cellA == "" || cellB == "" || cellC == "") {
            continue;
        }
        if (cellA == cellB && cellB == cellC) {
            roundWon = true;
            winningCells = condition;
            break;
        }
    }

    if (roundWon) {
        statusText.textContent = `${currentPlayer} Wins!`;
        statusText.className = 'player-indicator ' + (currentPlayer === 'X' ? 'x-active' : 'o-active');
        running = false;
        highlightWinningCells(winningCells);
        showModal(currentPlayer);
    } else if (!options.includes("")) {
        statusText.textContent = `Draw!`;
        statusText.className = 'player-indicator';
        running = false;
        showModal("Draw");
    } else {
        changePlayer();
    }
}

function highlightWinningCells(winningCells) {
    winningCells.forEach(index => {
        cells[index].classList.add('win-cell');
    });
}

function showModal(result) {
    setTimeout(() => {
        winModal.classList.remove('hidden');
        winnerText.className = ''; // reset classes
        
        if (result === "Draw") {
            winnerText.textContent = "It's a Draw!";
            winnerText.classList.add('winnerText-draw');
        } else {
            winnerText.textContent = `${result} Wins!`;
            winnerText.classList.add(`winnerText-${result.toLowerCase()}`);
        }
    }, 600); // Wait for a short time before showing modal
}

function restartGame() {
    currentPlayer = "X";
    options = ["", "", "", "", "", "", "", "", ""];
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
    updateStatusClasses();
    
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove('x', 'o', 'win-cell');
    });
    
    winModal.classList.add('hidden');
    running = true;
}
