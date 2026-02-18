const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreElement = document.getElementById('scoreBoard');

const gridSize = 20;
const tileCountX = canvas.width / gridSize;
const tileCountY = canvas.height / gridSize;

let score = 0;
let snake = [];
let food = { x: 10, y: 10 };
let dx = 0;
let dy = 0;
let gameInterval;
let isGameOver = false;
let isGameRunning = false;

// Initialize Snake
function initGame() {
    snake = [
        { x: 10, y: 10 },
        { x: 9, y: 10 },
        { x: 8, y: 10 }
    ];
    score = 0;
    dx = 1;
    dy = 0;
    isGameOver = false;
    isGameRunning = true;
    scoreElement.innerText = 'Score: ' + score;
    placeFood();
    
    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(gameLoop, 100);
}

function gameLoop() {
    if (isGameOver) return;

    // Move Snake
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Wall Collision (Wrap around or Game Over - implementing Game Over for now)
    if (head.x < 0 || head.x >= tileCountX || head.y < 0 || head.y >= tileCountY) {
        gameOver();
        return;
    }

    // Self Collision
    for (let i = 0; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    // Check Food Collision
    if (head.x === food.x && head.y === food.y) {
        score += 10;
        scoreElement.innerText = 'Score: ' + score;
        placeFood();
    } else {
        snake.pop();
    }

    draw();
}

function draw() {
    // Clear Screen
    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw Food
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);

    // Draw Snake
    ctx.fillStyle = 'lime';
    for (let i = 0; i < snake.length; i++) {
        ctx.fillRect(snake[i].x * gridSize, snake[i].y * gridSize, gridSize - 2, gridSize - 2);
    }
}

function placeFood() {
    food = {
        x: Math.floor(Math.random() * tileCountX),
        y: Math.floor(Math.random() * tileCountY)
    };
    // Ensure food doesn't spawn on snake
    for (let i = 0; i < snake.length; i++) {
        if (food.x === snake[i].x && food.y === snake[i].y) {
            placeFood();
            break;
        }
    }
}

function gameOver() {
    isGameOver = true;
    isGameRunning = false;
    clearInterval(gameInterval);
    ctx.fillStyle = 'white';
    ctx.font = '50px Arial';
    ctx.fillText('Game Over', canvas.width / 2 - 130, canvas.height / 2);
    ctx.font = '20px Arial';
    ctx.fillText('Press OK or Enter to Restart', canvas.width / 2 - 130, canvas.height / 2 + 40);
}

// Input Handling
document.addEventListener('keydown', (event) => {
    switch(event.keyCode) {
        case 37: // Left Arrow
            if (dx !== 1) { dx = -1; dy = 0; }
            break;
        case 38: // Up Arrow
            if (dy !== 1) { dx = 0; dy = -1; }
            break;
        case 39: // Right Arrow
            if (dx !== -1) { dx = 1; dy = 0; }
            break;
        case 40: // Down Arrow
            if (dy !== -1) { dx = 0; dy = 1; }
            break;
        case 13: // Enter (OK Button)
            if (!isGameRunning) {
                initGame();
            }
            break;
        case 461: // Back Button (webOS specific)
            window.close(); // Close the app
            break; 
        case 403: // Red specific
        case 404: // Green specific
        case 405: // Yellow specific
        case 406: // Blue specific
            // Prevent default behavior for color keys if needed
            event.preventDefault();
            break;
    }
});

// Start game initially
initGame();
