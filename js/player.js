/**
 * EcoGenesis - Player Module
 * Handles player character, movement, and actions
 */

class Player {
    constructor(world, startX, startY) {
        this.world = world;
        this.gridX = startX;
        this.gridY = startY;
        
        // Player properties
        this.size = 30;
        this.speed = 4; // tiles per second
        this.color = '#ff6b6b';
        this.direction = { x: 0, y: 0 };
        
        // Inventory
        this.inventory = {
            wood: 0,
            soil: 0,
            water: 0,
            seeds: 5
        };
        
        // Action cooldowns
        this.plantCooldown = 0;
        this.harvestCooldown = 0;
        this.cleanCooldown = 0;
        this.actionRadius = 1.5; // tiles
        
        // Stats
        this.energy = 100;
        this.maxEnergy = 100;
    }

    /**
     * Update player state
     */
    update(deltaTime) {
        try {
            // Handle input
            this.handleInput(deltaTime);
            
            // Update cooldowns
            this.plantCooldown = Math.max(0, this.plantCooldown - deltaTime);
            this.harvestCooldown = Math.max(0, this.harvestCooldown - deltaTime);
            this.cleanCooldown = Math.max(0, this.cleanCooldown - deltaTime);
            
            // Regenerate energy slowly
            this.energy = Math.min(this.maxEnergy, this.energy + deltaTime * 5);
            
        } catch (error) {
            console.error('✗ Player update error:', error);
        }
    }

    /**
     * Handle keyboard input
     */
    handleInput(deltaTime) {
        const keys = window.keysPressed || {};
        const moveDistance = this.speed * deltaTime;
        
        let newX = this.gridX;
        let newY = this.gridY;
        
        // Movement
        if (keys['arrowup'] || keys['w']) {
            newY -= moveDistance;
        }
        if (keys['arrowdown'] || keys['s']) {
            newY += moveDistance;
        }
        if (keys['arrowleft'] || keys['a']) {
            newX -= moveDistance;
        }
        if (keys['arrowright'] || keys['d']) {
            newX += moveDistance;
        }
        
        // Clamp to world bounds
        const dims = this.world.getDimensions();
        newX = Math.max(0, Math.min(newX, dims.gridWidth - 1));
        newY = Math.max(0, Math.min(newY, dims.gridHeight - 1));
        
        this.gridX = newX;
        this.gridY = newY;
        
        // Actions
        if (keys['p']) {
            this.plantTree();
        }
        if (keys['c']) {
            this.cleanPollution();
        }
        if (keys['h']) {
            this.harvest();
        }
    }

    /**
     * Plant a tree at current location
     */
    plantTree() {
        if (this.plantCooldown > 0 || this.inventory.seeds <= 0) {
            return false;
        }
        
        const gridX = Math.round(this.gridX);
        const gridY = Math.round(this.gridY);
        
        // Check if tile is plantable
        const tile = this.world.getTile(gridX, gridY);
        if (!tile || tile.type === this.world.TILE_TYPES.WATER || tile.type === this.world.TILE_TYPES.ROCK) {
            return false;
        }
        
        // Consume seed
        this.inventory.seeds--;
        this.plantCooldown = 0.5;
        this.energy = Math.max(0, this.energy - 5);
        
        // Notify ecosystem to plant tree
        if (window.gameEcosystem) {
            window.gameEcosystem.plantTree(gridX, gridY);
        }
        
        return true;
    }

    /**
     * Clean pollution around player
     */
    cleanPollution() {
        if (this.cleanCooldown > 0 || this.energy < 10) {
            return false;
        }
        
        const gridX = Math.round(this.gridX);
        const gridY = Math.round(this.gridY);
        
        // Clean tiles in radius
        let cleaned = 0;
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                const tx = gridX + dx;
                const ty = gridY + dy;
                
                if (this.world.removePollution(tx, ty, 20)) {
                    cleaned++;
                }
            }
        }
        
        if (cleaned > 0) {
            this.cleanCooldown = 0.8;
            this.energy = Math.max(0, this.energy - 15);
            return true;
        }
        
        return false;
    }

    /**
     * Harvest resources from nearby tiles
     */
    harvest() {
        if (this.harvestCooldown > 0 || this.energy < 5) {
            return false;
        }
        
        const gridX = Math.round(this.gridX);
        const gridY = Math.round(this.gridY);
        
        // Harvest from adjacent tiles
        let harvested = 0;
        for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
                const tx = gridX + dx;
                const ty = gridY + dy;
                const tile = this.world.getTile(tx, ty);
                
                if (tile) {
                    if (tile.type === this.world.TILE_TYPES.SOIL) {
                        this.inventory.soil += 2;
                        harvested++;
                    } else if (tile.type === this.world.TILE_TYPES.GRASS) {
                        this.inventory.water += 1;
                        harvested++;
                    }
                }
            }
        }
        
        if (harvested > 0) {
            this.harvestCooldown = 0.6;
            this.energy = Math.max(0, this.energy - 8);
            return true;
        }
        
        return false;
    }

    /**
     * Render player character
     */
    render(ctx) {
        try {
            const dims = this.world.getDimensions();
            const pixelX = this.gridX * dims.tileSize;
            const pixelY = this.gridY * dims.tileSize;
            
            // Draw player circle
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(pixelX + dims.tileSize / 2, pixelY + dims.tileSize / 2, this.size / 2, 0, Math.PI * 2);
            ctx.fill();
            
            // Draw player outline
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 2;
            ctx.stroke();
            
            // Draw energy indicator
            const energyPercent = this.energy / this.maxEnergy;
            ctx.fillStyle = energyPercent > 0.5 ? '#4ade80' : '#fbbf24';
            ctx.fillRect(
                pixelX + dims.tileSize / 2 - 15,
                pixelY - 10,
                30 * energyPercent,
                4
            );
            
            // Draw action radius (optional visual)
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(pixelX + dims.tileSize / 2, pixelY + dims.tileSize / 2, this.actionRadius * dims.tileSize, 0, Math.PI * 2);
            ctx.stroke();
            
        } catch (error) {
            console.error('✗ Player render error:', error);
        }
    }

    /**
     * Get player grid position
     */
    getGridPosition() {
        return {
            x: Math.round(this.gridX),
            y: Math.round(this.gridY)
        };
    }

    /**
     * Get inventory
     */
    getInventory() {
        return { ...this.inventory };
    }

    /**
     * Get energy level
     */
    getEnergy() {
        return this.energy;
    }

    /**
     * Get energy percentage
     */
    getEnergyPercent() {
        return (this.energy / this.maxEnergy) * 100;
    }
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = Player;
}

