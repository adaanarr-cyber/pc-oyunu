/**
 * EcoGenesis - Core Game Engine
 * Handles main game loop, timing, and frame management
 */

class GameEngine {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.isRunning = false;
        this.isPaused = false;
        this.frameCount = 0;
        this.deltaTime = 0;
        this.lastTime = Date.now();
        this.fps = 60;
        this.frameTime = 1000 / this.fps;
        
        // Game systems
        this.world = null;
        this.player = null;
        this.ecosystem = null;
        this.ui = null;
        
        // Event listeners
        this.setupEventListeners();
    }

    /**
     * Initialize the game engine with all systems
     */
    init(world, player, ecosystem, ui) {
        try {
            this.world = world;
            this.player = player;
            this.ecosystem = ecosystem;
            this.ui = ui;
            
            console.log('✓ Game Engine initialized');
            return true;
        } catch (error) {
            console.error('✗ Engine initialization failed:', error);
            return false;
        }
    }

    /**
     * Setup keyboard and input event listeners
     */
    setupEventListeners() {
        const keys = {};
        
        // Store keys globally for access in other modules
        window.keysPressed = keys;
        
        document.addEventListener('keydown', (e) => {
            keys[e.key.toLowerCase()] = true;
            
            // Handle pause toggle
            if (e.key === ' ') {
                e.preventDefault();
                this.togglePause();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            keys[e.key.toLowerCase()] = false;
        });
    }

    /**
     * Toggle pause state
     */
    togglePause() {
        this.isPaused = !this.isPaused;
        const message = this.isPaused ? '⏸️ Game Paused' : '▶️ Game Resumed';
        if (this.ui) {
            this.ui.setMessage(message);
        }
    }

    /**
     * Start the game loop
     */
    start() {
        if (this.isRunning) return;
        this.isRunning = true;
        this.lastTime = Date.now();
        this.gameLoop();
    }

    /**
     * Stop the game loop
     */
    stop() {
        this.isRunning = false;
    }

    /**
     * Main game loop - called every frame
     */
    gameLoop = () => {
        if (!this.isRunning) return;

        // Calculate delta time
        const currentTime = Date.now();
        this.deltaTime = (currentTime - this.lastTime) / 1000;
        this.lastTime = currentTime;
        this.frameCount++;

        try {
            // Update game state (if not paused)
            if (!this.isPaused) {
                this.update(this.deltaTime);
            }

            // Render
            this.render();

        } catch (error) {
            console.error('✗ Game loop error:', error);
            this.stop();
            if (this.ui) {
                this.ui.setMessage('❌ Game Error: ' + error.message);
            }
        }

        // Request next frame
        requestAnimationFrame(this.gameLoop);
    }

    /**
     * Update game logic
     */
    update(deltaTime) {
        try {
            // Update player
            if (this.player) {
                this.player.update(deltaTime);
            }

            // Update ecosystem
            if (this.ecosystem) {
                this.ecosystem.update(deltaTime);
            }

            // Update world
            if (this.world) {
                this.world.update(deltaTime);
            }

        } catch (error) {
            console.error('✗ Update error:', error);
            throw error;
        }
    }

    /**
     * Render game graphics
     */
    render() {
        try {
            // Clear canvas
            this.clearCanvas();

            // Render world
            if (this.world) {
                this.world.render(this.ctx);
            }

            // Render ecosystem entities
            if (this.ecosystem) {
                this.ecosystem.render(this.ctx);
            }

            // Render player
            if (this.player) {
                this.player.render(this.ctx);
            }

            // Render UI
            if (this.ui) {
                this.ui.render(this.ctx);
            }

        } catch (error) {
            console.error('✗ Render error:', error);
            throw error;
        }
    }

    /**
     * Clear canvas with background color
     */
    clearCanvas() {
        this.ctx.fillStyle = '#e0f6ff';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    }

    /**
     * Get canvas context
     */
    getContext() {
        return this.ctx;
    }

    /**
     * Get canvas dimensions
     */
    getCanvasDimensions() {
        return {
            width: this.canvas.width,
            height: this.canvas.height
        };
    }

    /**
     * Get current frame count
     */
    getFrameCount() {
        return this.frameCount;
    }

    /**
     * Get delta time
     */
    getDeltaTime() {
        return this.deltaTime;
    }
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = GameEngine;
}

