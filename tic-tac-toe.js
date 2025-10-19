window.onload = function() {

    console.log("Tic Tac Toe script loaded");

    let preCells = document.querySelectorAll("#board div");
    preCells.forEach(cell => cell.classList.add('square'));

    const cells = document.querySelectorAll('.square');
    const statusText = document.getElementById('status');
    const restartButton = document.querySelector('.controls .btn');

    let currentPlayer = 'X';
    let gameActive = true;
    let board = ['', '', '', '', '', '', '', '', ''];

    const winningConditions = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    function handleCellClick(clickedCellEvent) {
        const clickedCell = clickedCellEvent.target;
        const clickedIndex = Array.from(cells).indexOf(clickedCell);

        if (board[clickedIndex] !== '' || !gameActive) {
            return;
        }

        updateCell(clickedCell, clickedIndex);
        checkResult();
    }

    function updateCell(cell, index) {
        board[index] = currentPlayer;
        cell.innerText = currentPlayer;
    }

    function changePlayer() {
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        statusText.innerText = `It's ${currentPlayer}'s turn`;
    }

    function checkResult() {
        let roundWon = false;
        for (let i = 0; i < winningConditions.length; i++) {
            const [a, b, c] = winningConditions[i];
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                roundWon = true;
                break;
            }
        }

        if (roundWon) {
            statusText.innerText = `Player ${currentPlayer} has won!`;
            gameActive = false;
            return;
        }

        if (!board.includes('')) {
            statusText.innerText = 'Game ended in a draw!';
            gameActive = false;
            return;
        }

        changePlayer();
    }

    function restartGame() {
        currentPlayer = 'X';
        gameActive = true;
        board = ['', '', '', '', '', '', '', '', ''];
        statusText.innerText = `It's ${currentPlayer}'s turn`;
        cells.forEach(cell => cell.innerText = '');
    }

    cells.forEach(cell => cell.addEventListener('click', handleCellClick));

    cells.forEach(cell => cell.addEventListener('mouseenter', () => {
        cell.classList.add('hover');
    }));

    cells.forEach(cell => cell.addEventListener('mouseleave', () => {
        cell.classList.remove('hover');
    }));

    restartButton.addEventListener('click', restartGame);
};