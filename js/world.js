/**
 * EcoGenesis - World Module
 * Handles terrain, tile management, and world state
 */

class World {
    constructor(width, height, tileSize = 40) {
        this.width = width;
        this.height = height;
        this.tileSize = tileSize;
        
        // Grid dimensions
        this.gridWidth = Math.ceil(width / tileSize);
        this.gridHeight = Math.ceil(height / tileSize);
        
        // Tile types
        this.TILE_TYPES = {
            GRASS: 0,
            SOIL: 1,
            WATER: 2,
            ROCK: 3,
            POLLUTION: 4
        };
        
        // Initialize tile grid
        this.tiles = this.generateTerrain();
        this.pollutionLevel = 0; // 0-100
    }

    /**
     * Generate initial terrain using simple noise-like pattern
     */
    generateTerrain() {
        const tiles = [];
        
        for (let y = 0; y < this.gridHeight; y++) {
            tiles[y] = [];
            for (let x = 0; x < this.gridWidth; x++) {
                // Simple pseudo-random terrain generation
                const noise = Math.sin(x * 0.1) * Math.cos(y * 0.1);
                const random = Math.random();
                
                let tileType = this.TILE_TYPES.GRASS;
                
                if (random < 0.1) {
                    tileType = this.TILE_TYPES.WATER;
                } else if (random < 0.2) {
                    tileType = this.TILE_TYPES.ROCK;
                } else if (noise > 0.5) {
                    tileType = this.TILE_TYPES.SOIL;
                }
                
                tiles[y][x] = {
                    type: tileType,
                    health: 100,
                    pollutionAmount: 0,
                    moisture: 50
                };
            }
        }
        
        return tiles;
    }

    /**
     * Get tile at grid position
     */
    getTile(gridX, gridY) {
        if (gridX < 0 || gridY < 0 || gridX >= this.gridWidth || gridY >= this.gridHeight) {
            return null;
        }
        return this.tiles[gridY][gridX];
    }

    /**
     * Set tile type
     */
    setTile(gridX, gridY, tileType) {
        const tile = this.getTile(gridX, gridY);
        if (tile) {
            tile.type = tileType;
            return true;
        }
        return false;
    }

    /**
     * Add pollution to a tile
     */
    addPollution(gridX, gridY, amount) {
        const tile = this.getTile(gridX, gridY);
        if (tile) {
            tile.pollutionAmount = Math.min(100, tile.pollutionAmount + amount);
            this.pollutionLevel = Math.min(100, this.pollutionLevel + amount * 0.1);
            return true;
        }
        return false;
    }

    /**
     * Remove pollution from a tile
     */
    removePollution(gridX, gridY, amount) {
        const tile = this.getTile(gridX, gridY);
        if (tile) {
            tile.pollutionAmount = Math.max(0, tile.pollutionAmount - amount);
            this.pollutionLevel = Math.max(0, this.pollutionLevel - amount * 0.1);
            return true;
        }
        return false;
    }

    /**
     * Reduce global pollution level over time (natural recovery)
     */
    naturalRecovery() {
        this.pollutionLevel = Math.max(0, this.pollutionLevel - 0.01);
        
        // Reduce pollution on tiles
        for (let y = 0; y < this.gridHeight; y++) {
            for (let x = 0; x < this.gridWidth; x++) {
                if (this.tiles[y][x].pollutionAmount > 0) {
                    this.tiles[y][x].pollutionAmount = Math.max(0, this.tiles[y][x].pollutionAmount - 0.05);
                }
            }
        }
    }

    /**
     * Get world dimensions
     */
    getDimensions() {
        return {
            width: this.width,
            height: this.height,
            gridWidth: this.gridWidth,
            gridHeight: this.gridHeight,
            tileSize: this.tileSize
        };
    }

    /**
     * Get grid position from pixel coordinates
     */
    getGridPosition(pixelX, pixelY) {
        return {
            x: Math.floor(pixelX / this.tileSize),
            y: Math.floor(pixelY / this.tileSize)
        };
    }

    /**
     * Get pixel position from grid coordinates
     */
    getPixelPosition(gridX, gridY) {
        return {
            x: gridX * this.tileSize,
            y: gridY * this.tileSize
        };
    }

    /**
     * Update world state
     */
    update(deltaTime) {
        // Natural recovery from pollution
        this.naturalRecovery();
    }

    /**
     * Render world tiles
     */
    render(ctx) {
        try {
            for (let y = 0; y < this.gridHeight; y++) {
                for (let x = 0; x < this.gridWidth; x++) {
                    this.renderTile(ctx, x, y);
                }
            }
        } catch (error) {
            console.error('✗ World render error:', error);
        }
    }

    /**
     * Render a single tile
     */
    renderTile(ctx, gridX, gridY) {
        const tile = this.tiles[gridY][gridX];
        const x = gridX * this.tileSize;
        const y = gridY * this.tileSize;
        
        // Base tile color
        let color = '#90ee90'; // Default grass
        
        switch (tile.type) {
            case this.TILE_TYPES.GRASS:
                color = '#90ee90';
                break;
            case this.TILE_TYPES.SOIL:
                color = '#8b7355';
                break;
            case this.TILE_TYPES.WATER:
                color = '#4da6ff';
                break;
            case this.TILE_TYPES.ROCK:
                color = '#808080';
                break;
            case this.TILE_TYPES.POLLUTION:
                color = '#664d4d';
                break;
        }
        
        // Adjust color based on pollution
        if (tile.pollutionAmount > 0) {
            const pollutionIntensity = tile.pollutionAmount / 100;
            color = this.lerpColor(color, '#4d3d3d', pollutionIntensity);
        }
        
        // Draw tile
        ctx.fillStyle = color;
        ctx.fillRect(x, y, this.tileSize, this.tileSize);
        
        // Draw grid lines
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.lineWidth = 1;
        ctx.strokeRect(x, y, this.tileSize, this.tileSize);
    }

    /**
     * Linear interpolation between two colors
     */
    lerpColor(color1, color2, t) {
        // Simple color lerp (could be improved)
        const c1 = this.hexToRgb(color1);
        const c2 = this.hexToRgb(color2);
        
        const r = Math.round(c1.r + (c2.r - c1.r) * t);
        const g = Math.round(c1.g + (c2.g - c1.g) * t);
        const b = Math.round(c1.b + (c2.b - c1.b) * t);
        
        return `rgb(${r}, ${g}, ${b})`;
    }

    /**
     * Convert hex color to RGB
     */
    hexToRgb(hex) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result ? {
            r: parseInt(result[1], 16),
            g: parseInt(result[2], 16),
            b: parseInt(result[3], 16)
        } : { r: 144, g: 238, b: 144 };
    }

    /**
     * Get pollution level
     */
    getPollutionLevel() {
        return this.pollutionLevel;
    }

    /**
     * Get overall world health
     */
    getWorldHealth() {
        let totalHealth = 0;
        let count = 0;
        
        for (let y = 0; y < this.gridHeight; y++) {
            for (let x = 0; x < this.gridWidth; x++) {
                totalHealth += this.tiles[y][x].health;
                count++;
            }
        }
        
        return count > 0 ? totalHealth / count : 50;
    }
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = World;
}

