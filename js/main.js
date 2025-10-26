/**
 * EcoGenesis - Main Game Entry Point
 * Initializes all game systems and starts the game loop
 */

// Global game instance
let gameEngine = null;
let gameWorld = null;
let gamePlayer = null;
let gameEcosystem = null;
let gameUI = null;

/**
 * Initialize game
 */
function initGame() {
    try {
        // Get canvas
        const canvas = document.getElementById('gameCanvas');
        if (!canvas) {
            throw new Error('Canvas element not found');
        }

        // Create game engine
        gameEngine = new GameEngine(canvas);
        console.log('✓ Engine created');

        // Create world
        gameWorld = new World(canvas.width, canvas.height, 40);
        console.log('✓ World created');

        // Create player
        gamePlayer = new Player(gameWorld, 10, 10);
        console.log('✓ Player created');

        // Create ecosystem
        gameEcosystem = new Ecosystem(gameWorld);
        console.log('✓ Ecosystem created');

        // Create UI
        gameUI = new UI(canvas, gameWorld, gamePlayer, gameEcosystem);
        console.log('✓ UI created');

        // Initialize engine with all systems
        const initSuccess = gameEngine.init(gameWorld, gamePlayer, gameEcosystem, gameUI);
        if (!initSuccess) {
            throw new Error('Engine initialization failed');
        }

        // Store ecosystem globally for player access
        window.gameEcosystem = gameEcosystem;

        // Start game loop
        gameEngine.start();
        console.log('✓ Game loop started');

        // Log initial stats
        console.log('Game initialized successfully!');
        console.log('World size:', gameWorld.getDimensions());
        console.log('Player position:', gamePlayer.getGridPosition());
        console.log('Ecosystem stats:', gameEcosystem.getStats());

        return true;

    } catch (error) {
        console.error('✗ Game initialization failed:', error);
        const messageEl = document.getElementById('game-message');
        if (messageEl) {
            messageEl.textContent = '❌ Initialization Error: ' + error.message;
        }
        return false;
    }
}

/**
 * Game loop update (called by engine)
 */
function updateGame(deltaTime) {
    try {
        if (gameUI) {
            gameUI.update(deltaTime);
        }
    } catch (error) {
        console.error('✗ Game update error:', error);
    }
}

/**
 * Handle window resize
 */
function handleResize() {
    try {
        // Optional: resize canvas to fit window
        // Uncomment if needed
        /*
        const canvas = document.getElementById('gameCanvas');
        if (canvas) {
            canvas.width = window.innerWidth - 300;
            canvas.height = window.innerHeight - 150;
        }
        */
    } catch (error) {
        console.error('✗ Resize error:', error);
    }
}

/**
 * Handle page unload
 */
function handleUnload() {
    try {
        if (gameEngine) {
            gameEngine.stop();
        }
    } catch (error) {
        console.error('✗ Unload error:', error);
    }
}

/**
 * Initialize game when DOM is ready
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded, initializing game...');
    
    // Check for required elements
    const requiredElements = [
        'gameCanvas',
        'eco-value',
        'soil-value',
        'pollution-value',
        'wildlife-count',
        'tree-count',
        'game-message'
    ];
    
    let allElementsFound = true;
    for (const elementId of requiredElements) {
        if (!document.getElementById(elementId)) {
            console.warn('⚠️ Missing element:', elementId);
            allElementsFound = false;
        }
    }
    
    if (!allElementsFound) {
        console.warn('⚠️ Some UI elements are missing, but game will still run');
    }
    
    // Initialize game
    const success = initGame();
    
    if (success) {
        console.log('✓ Game ready to play!');
    } else {
        console.error('✗ Failed to initialize game');
    }
});

/**
 * Event listeners
 */
window.addEventListener('resize', handleResize);
window.addEventListener('beforeunload', handleUnload);

/**
 * Error handling
 */
window.addEventListener('error', function(event) {
    console.error('✗ Global error:', event.error);
    if (gameUI) {
        gameUI.setMessage('❌ Error: ' + event.error.message);
    }
});

window.addEventListener('unhandledrejection', function(event) {
    console.error('✗ Unhandled promise rejection:', event.reason);
    if (gameUI) {
        gameUI.setMessage('❌ Error: ' + event.reason);
    }
});

// Log game start
console.log('🎮 EcoGenesis v1.0 - Loading...');

