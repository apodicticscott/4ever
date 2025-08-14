// 2048 Game Logic

document.addEventListener('DOMContentLoaded', function() {
    // Initialize the game when the window with id 'game-2048-window' is shown
    const gameWindow = document.getElementById('game-2048-window');
    if (gameWindow) {
        initGame();
    }
});

function initGame() {
    // Game state variables
    let grid = [];
    let score = 0;
    let bestScore = localStorage.getItem('2048-best-score') || 0;
    let gameOver = false;
    let gameWon = false;
    let moved = false;
    
    // DOM elements
    const gameScoreElement = document.getElementById('game-score');
    const gameBestElement = document.getElementById('game-best');
    const gameGridContainer = document.querySelector('.game-grid-container');
    const gameGrid = document.querySelector('.game-grid');
    const gameMessage = document.querySelector('.game-message');
    const gameNewGameButton = document.getElementById('game-new-game');
    const gameRetryButton = document.getElementById('game-retry');
    
    // Initialize the game
    function initialize() {
        // Clear the grid
        grid = [
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0],
            [0, 0, 0, 0]
        ];
        
        // Reset game state
        score = 0;
        gameOver = false;
        gameWon = false;
        moved = false;
        
        // Update the score display
        updateScore();
        
        // Clear the grid
        clearGrid();
        
        // Add initial tiles
        addRandomTile();
        addRandomTile();
        
        // Render the grid
        renderGrid();
        
        // Hide game message
        gameMessage.classList.remove('game-won');
        gameMessage.classList.remove('game-over');
    }
    
    // Clear the grid
    function clearGrid() {
        // Remove all tiles
        const tiles = document.querySelectorAll('.game-tile');
        tiles.forEach(tile => {
            tile.remove();
        });
        
        // Create grid cells
        gameGrid.innerHTML = '';
        for (let i = 0; i < 16; i++) {
            const cell = document.createElement('div');
            cell.className = 'game-grid-cell';
            gameGrid.appendChild(cell);
        }
    }
    
    // Add a random tile to the grid
    function addRandomTile() {
        // Find all empty cells
        const emptyCells = [];
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (grid[i][j] === 0) {
                    emptyCells.push({row: i, col: j});
                }
            }
        }
        
        // If there are no empty cells, return
        if (emptyCells.length === 0) {
            return;
        }
        
        // Choose a random empty cell
        const randomCell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
        
        // Set the value of the cell to 2 or 4
        grid[randomCell.row][randomCell.col] = Math.random() < 0.9 ? 2 : 4;
        
        // Create a new tile element
        const tile = document.createElement('div');
        tile.className = `game-tile game-tile-${grid[randomCell.row][randomCell.col]}`;
        tile.textContent = grid[randomCell.row][randomCell.col];
        tile.style.top = `${randomCell.row * 90 + 10}px`;
        tile.style.left = `${randomCell.col * 90 + 10}px`;
        tile.style.animation = 'pop 200ms';
        
        // Add the tile to the grid
        gameGridContainer.appendChild(tile);
    }
    
    // Render the grid
    function renderGrid() {
        // Remove all tiles
        const tiles = document.querySelectorAll('.game-tile');
        tiles.forEach(tile => {
            tile.remove();
        });
        
        // Create new tiles
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (grid[i][j] !== 0) {
                    const tile = document.createElement('div');
                    tile.className = `game-tile game-tile-${grid[i][j]}`;
                    tile.textContent = grid[i][j];
                    tile.style.top = `${i * 90 + 10}px`;
                    tile.style.left = `${j * 90 + 10}px`;
                    
                    // Add the tile to the grid
                    gameGridContainer.appendChild(tile);
                }
            }
        }
    }
    
    // Update the score display
    function updateScore() {
        gameScoreElement.textContent = score;
        gameBestElement.textContent = bestScore;
        
        // Update best score if needed
        if (score > bestScore) {
            bestScore = score;
            localStorage.setItem('2048-best-score', bestScore);
            gameBestElement.textContent = bestScore;
        }
    }
    
    // Move tiles in a direction
    function move(direction) {
        // If the game is over, return
        if (gameOver || gameWon) {
            return;
        }
        
        // Reset moved flag
        moved = false;
        
        // Clone the grid for comparison
        const oldGrid = JSON.parse(JSON.stringify(grid));
        
        // Move tiles based on direction
        switch (direction) {
            case 'up':
                moveUp();
                break;
            case 'right':
                moveRight();
                break;
            case 'down':
                moveDown();
                break;
            case 'left':
                moveLeft();
                break;
        }
        
        // If the grid changed, add a new tile
        if (moved) {
            addRandomTile();
            
            // Check if the game is over
            if (isGameOver()) {
                gameOver = true;
                gameMessage.classList.add('game-over');
            }
        }
        
        // Render the grid
        renderGrid();
        
        // Update the score
        updateScore();
    }
    
    // Move tiles up
    function moveUp() {
        for (let j = 0; j < 4; j++) {
            // Merge tiles
            for (let i = 1; i < 4; i++) {
                if (grid[i][j] !== 0) {
                    let row = i;
                    while (row > 0 && grid[row - 1][j] === 0) {
                        grid[row - 1][j] = grid[row][j];
                        grid[row][j] = 0;
                        row--;
                        moved = true;
                    }
                    if (row > 0 && grid[row - 1][j] === grid[row][j]) {
                        grid[row - 1][j] *= 2;
                        grid[row][j] = 0;
                        score += grid[row - 1][j];
                        moved = true;
                        
                        // Check if the player won
                        if (grid[row - 1][j] === 2048 && !gameWon) {
                            gameWon = true;
                            gameMessage.classList.add('game-won');
                        }
                    }
                }
            }
        }
    }
    
    // Move tiles right
    function moveRight() {
        for (let i = 0; i < 4; i++) {
            // Merge tiles
            for (let j = 2; j >= 0; j--) {
                if (grid[i][j] !== 0) {
                    let col = j;
                    while (col < 3 && grid[i][col + 1] === 0) {
                        grid[i][col + 1] = grid[i][col];
                        grid[i][col] = 0;
                        col++;
                        moved = true;
                    }
                    if (col < 3 && grid[i][col + 1] === grid[i][col]) {
                        grid[i][col + 1] *= 2;
                        grid[i][col] = 0;
                        score += grid[i][col + 1];
                        moved = true;
                        
                        // Check if the player won
                        if (grid[i][col + 1] === 2048 && !gameWon) {
                            gameWon = true;
                            gameMessage.classList.add('game-won');
                        }
                    }
                }
            }
        }
    }
    
    // Move tiles down
    function moveDown() {
        for (let j = 0; j < 4; j++) {
            // Merge tiles
            for (let i = 2; i >= 0; i--) {
                if (grid[i][j] !== 0) {
                    let row = i;
                    while (row < 3 && grid[row + 1][j] === 0) {
                        grid[row + 1][j] = grid[row][j];
                        grid[row][j] = 0;
                        row++;
                        moved = true;
                    }
                    if (row < 3 && grid[row + 1][j] === grid[row][j]) {
                        grid[row + 1][j] *= 2;
                        grid[row][j] = 0;
                        score += grid[row + 1][j];
                        moved = true;
                        
                        // Check if the player won
                        if (grid[row + 1][j] === 2048 && !gameWon) {
                            gameWon = true;
                            gameMessage.classList.add('game-won');
                        }
                    }
                }
            }
        }
    }
    
    // Move tiles left
    function moveLeft() {
        for (let i = 0; i < 4; i++) {
            // Merge tiles
            for (let j = 1; j < 4; j++) {
                if (grid[i][j] !== 0) {
                    let col = j;
                    while (col > 0 && grid[i][col - 1] === 0) {
                        grid[i][col - 1] = grid[i][col];
                        grid[i][col] = 0;
                        col--;
                        moved = true;
                    }
                    if (col > 0 && grid[i][col - 1] === grid[i][col]) {
                        grid[i][col - 1] *= 2;
                        grid[i][col] = 0;
                        score += grid[i][col - 1];
                        moved = true;
                        
                        // Check if the player won
                        if (grid[i][col - 1] === 2048 && !gameWon) {
                            gameWon = true;
                            gameMessage.classList.add('game-won');
                        }
                    }
                }
            }
        }
    }
    
    // Check if the game is over
    function isGameOver() {
        // Check if there are any empty cells
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (grid[i][j] === 0) {
                    return false;
                }
            }
        }
        
        // Check if there are any adjacent cells with the same value
        for (let i = 0; i < 4; i++) {
            for (let j = 0; j < 4; j++) {
                if (i < 3 && grid[i][j] === grid[i + 1][j]) {
                    return false;
                }
                if (j < 3 && grid[i][j] === grid[i][j + 1]) {
                    return false;
                }
            }
        }
        
        // If we get here, the game is over
        return true;
    }
    
    // Handle keyboard events
    function handleKeydown(event) {
        // Only handle keyboard events if the game window is visible
        const gameWindow = document.getElementById('game-2048-window');
        if (!gameWindow || gameWindow.style.display === 'none') {
            return;
        }
        
        switch (event.key) {
            case 'ArrowUp':
                move('up');
                break;
            case 'ArrowRight':
                move('right');
                break;
            case 'ArrowDown':
                move('down');
                break;
            case 'ArrowLeft':
                move('left');
                break;
        }
    }
    
    // Add event listeners
    document.addEventListener('keydown', handleKeydown);
    
    // New game button
    gameNewGameButton.addEventListener('click', initialize);
    gameRetryButton.addEventListener('click', initialize);
    
    // Initialize the game
    initialize();
}