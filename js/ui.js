/**
 * EcoGenesis - UI Module
 * Handles HUD, stats display, and user interface
 */

class UI {
    constructor(canvas, world, player, ecosystem) {
        this.canvas = canvas;
        this.world = world;
        this.player = player;
        this.ecosystem = ecosystem;
        
        // Message system
        this.message = 'Welcome to EcoGenesis!';
        this.messageTimer = 0;
        this.messageDuration = 3;
        
        // DOM elements
        this.ecoValueEl = document.getElementById('eco-value');
        this.ecoBalanceFillEl = document.getElementById('eco-balance-fill');
        this.soilValueEl = document.getElementById('soil-value');
        this.soilHealthFillEl = document.getElementById('soil-health-fill');
        this.pollutionValueEl = document.getElementById('pollution-value');
        this.pollutionFillEl = document.getElementById('pollution-fill');
        this.wildlifeCountEl = document.getElementById('wildlife-count');
        this.treeCountEl = document.getElementById('tree-count');
        this.gameMessageEl = document.getElementById('game-message');
    }

    /**
     * Set message to display
     */
    setMessage(message) {
        this.message = message;
        this.messageTimer = 0;
    }

    /**
     * Update UI state
     */
    update(deltaTime) {
        try {
            // Update message timer
            this.messageTimer += deltaTime;
            
            // Update DOM elements
            this.updateStats();
            
        } catch (error) {
            console.error('✗ UI update error:', error);
        }
    }

    /**
     * Update stats display
     */
    updateStats() {
        try {
            // Eco balance
            const ecoBalance = this.ecosystem.getEcoBalance();
            if (this.ecoValueEl) {
                this.ecoValueEl.textContent = Math.round(ecoBalance) + '%';
            }
            if (this.ecoBalanceFillEl) {
                this.ecoBalanceFillEl.style.width = ecoBalance + '%';
            }
            
            // Soil health
            const soilHealth = this.ecosystem.getSoilHealth();
            if (this.soilValueEl) {
                this.soilValueEl.textContent = Math.round(soilHealth) + '%';
            }
            if (this.soilHealthFillEl) {
                this.soilHealthFillEl.style.width = soilHealth + '%';
            }
            
            // Pollution
            const pollution = this.world.getPollutionLevel();
            if (this.pollutionValueEl) {
                this.pollutionValueEl.textContent = Math.round(pollution) + '%';
            }
            if (this.pollutionFillEl) {
                this.pollutionFillEl.style.width = pollution + '%';
            }
            
            // Wildlife count
            const animalCount = this.ecosystem.getAnimalCount();
            if (this.wildlifeCountEl) {
                this.wildlifeCountEl.textContent = animalCount;
            }
            
            // Tree count
            const treeCount = this.ecosystem.getTreeCount();
            if (this.treeCountEl) {
                this.treeCountEl.textContent = treeCount;
            }
            
            // Message
            if (this.gameMessageEl) {
                this.gameMessageEl.textContent = this.message;
            }
            
        } catch (error) {
            console.error('✗ Stats update error:', error);
        }
    }

    /**
     * Render on-canvas UI elements
     */
    render(ctx) {
        try {
            // Render player inventory info
            this.renderInventory(ctx);
            
            // Render FPS counter
            this.renderDebugInfo(ctx);
            
        } catch (error) {
            console.error('✗ UI render error:', error);
        }
    }

    /**
     * Render player inventory
     */
    renderInventory(ctx) {
        const inventory = this.player.getInventory();
        const energy = this.player.getEnergy();
        
        // Background panel
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(10, 10, 200, 120);
        
        // Border
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 2;
        ctx.strokeRect(10, 10, 200, 120);
        
        // Title
        ctx.fillStyle = '#4ade80';
        ctx.font = 'bold 14px Arial';
        ctx.fillText('📦 Inventory', 20, 30);
        
        // Inventory items
        ctx.fillStyle = '#ffffff';
        ctx.font = '12px Arial';
        ctx.fillText('Seeds: ' + inventory.seeds, 20, 50);
        ctx.fillText('Soil: ' + inventory.soil, 20, 65);
        ctx.fillText('Water: ' + inventory.water, 20, 80);
        ctx.fillText('Wood: ' + inventory.wood, 20, 95);
        
        // Energy bar
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(20, 105, 180, 15);
        
        const energyPercent = energy / 100;
        ctx.fillStyle = energy > 50 ? '#4ade80' : '#fbbf24';
        ctx.fillRect(20, 105, 180 * energyPercent, 15);
        
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 1;
        ctx.strokeRect(20, 105, 180, 15);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = '10px Arial';
        ctx.fillText('Energy: ' + Math.round(energy) + '%', 25, 116);
    }

    /**
     * Render debug information
     */
    renderDebugInfo(ctx) {
        const dims = this.canvas;
        
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(dims.width - 220, 10, 210, 60);
        
        ctx.strokeStyle = '#4ade80';
        ctx.lineWidth = 2;
        ctx.strokeRect(dims.width - 220, 10, 210, 60);
        
        ctx.fillStyle = '#4ade80';
        ctx.font = 'bold 12px Arial';
        ctx.fillText('🎮 Debug Info', dims.width - 210, 28);
        
        ctx.fillStyle = '#ffffff';
        ctx.font = '11px Arial';
        const playerPos = this.player.getGridPosition();
        ctx.fillText('Player: (' + playerPos.x + ', ' + playerPos.y + ')', dims.width - 210, 43);
        ctx.fillText('Trees: ' + this.ecosystem.getTreeCount() + ' | Animals: ' + this.ecosystem.getAnimalCount(), dims.width - 210, 56);
    }

    /**
     * Get message
     */
    getMessage() {
        return this.message;
    }
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = UI;
}

