/**
 * EcoGenesis - Ecosystem Module
 * Handles trees, animals, plants, and ecosystem dynamics
 */

class Tree {
    constructor(gridX, gridY, age = 0) {
        this.gridX = gridX;
        this.gridY = gridY;
        this.age = age; // 0-100
        this.maxAge = 100;
        this.health = 100;
        this.size = 15; // visual size
        this.growthRate = 0.5; // per second
        this.color = '#228b22';
    }

    /**
     * Update tree growth
     */
    update(deltaTime) {
        this.age = Math.min(this.maxAge, this.age + this.growthRate * deltaTime);
        this.size = 15 + (this.age / this.maxAge) * 20;
        
        // Tree dies of old age
        if (this.age >= this.maxAge) {
            this.health -= deltaTime * 10;
        }
    }

    /**
     * Check if tree is alive
     */
    isAlive() {
        return this.health > 0;
    }

    /**
     * Get age percentage
     */
    getAgePercent() {
        return (this.age / this.maxAge) * 100;
    }

    /**
     * Render tree
     */
    render(ctx, tileSize) {
        const x = this.gridX * tileSize + tileSize / 2;
        const y = this.gridY * tileSize + tileSize / 2;
        
        // Draw tree crown
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(x, y, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw tree trunk
        ctx.fillStyle = '#8b4513';
        ctx.fillRect(x - 3, y, 6, this.size / 3);
        
        // Draw health indicator
        if (this.health < 100) {
            ctx.fillStyle = '#ff6b6b';
            ctx.fillRect(x - 10, y - this.size / 2 - 8, 20 * (this.health / 100), 4);
        }
    }
}

class Animal {
    constructor(gridX, gridY, type = 'rabbit') {
        this.gridX = gridX;
        this.gridY = gridY;
        this.type = type; // 'rabbit', 'deer', 'bird'
        this.age = 0;
        this.maxAge = 50;
        this.health = 100;
        this.hunger = 50;
        this.size = 8;
        this.speed = 1.5;
        this.color = this.getColorByType(type);
        this.moveTimer = 0;
        this.moveInterval = Math.random() * 2 + 1;
        this.targetX = gridX;
        this.targetY = gridY;
    }

    /**
     * Get color by animal type
     */
    getColorByType(type) {
        const colors = {
            rabbit: '#d4a574',
            deer: '#8b6f47',
            bird: '#ffd700'
        };
        return colors[type] || '#d4a574';
    }

    /**
     * Update animal state
     */
    update(deltaTime, world) {
        this.age += deltaTime;
        this.hunger = Math.min(100, this.hunger + deltaTime * 5);
        this.health = Math.max(0, this.health - deltaTime * 2);
        
        // Random movement
        this.moveTimer += deltaTime;
        if (this.moveTimer >= this.moveInterval) {
            this.moveTimer = 0;
            this.moveInterval = Math.random() * 2 + 1;
            
            // Random target
            const angle = Math.random() * Math.PI * 2;
            const distance = Math.random() * 3 + 1;
            this.targetX = this.gridX + Math.cos(angle) * distance;
            this.targetY = this.gridY + Math.sin(angle) * distance;
            
            // Clamp to world
            const dims = world.getDimensions();
            this.targetX = Math.max(0, Math.min(this.targetX, dims.gridWidth - 1));
            this.targetY = Math.max(0, Math.min(this.targetY, dims.gridHeight - 1));
        }
        
        // Move towards target
        const dx = this.targetX - this.gridX;
        const dy = this.targetY - this.gridY;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance > 0.1) {
            const moveAmount = this.speed * deltaTime;
            this.gridX += (dx / distance) * moveAmount;
            this.gridY += (dy / distance) * moveAmount;
        }
        
        // Die if too old or unhealthy
        if (this.age >= this.maxAge || this.health <= 0) {
            return false;
        }
        
        return true;
    }

    /**
     * Render animal
     */
    render(ctx, tileSize) {
        const x = this.gridX * tileSize + tileSize / 2;
        const y = this.gridY * tileSize + tileSize / 2;
        
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(x, y, this.size / 2, 0, Math.PI * 2);
        ctx.fill();
        
        // Draw eyes
        ctx.fillStyle = '#000000';
        ctx.beginPath();
        ctx.arc(x - 2, y - 1, 1, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x + 2, y - 1, 1, 0, Math.PI * 2);
        ctx.fill();
    }
}

class Ecosystem {
    constructor(world) {
        this.world = world;
        this.trees = [];
        this.animals = [];
        
        // Ecosystem stats
        this.ecoBalance = 50; // 0-100
        this.soilHealth = 75; // 0-100
        this.biodiversity = 0;
        
        // Spawn initial animals
        this.spawnInitialAnimals();
    }

    /**
     * Spawn initial animals
     */
    spawnInitialAnimals() {
        const types = ['rabbit', 'deer', 'bird'];
        for (let i = 0; i < 5; i++) {
            const type = types[Math.floor(Math.random() * types.length)];
            const x = Math.random() * this.world.gridWidth;
            const y = Math.random() * this.world.gridHeight;
            this.animals.push(new Animal(x, y, type));
        }
    }

    /**
     * Plant a tree
     */
    plantTree(gridX, gridY) {
        try {
            const tree = new Tree(gridX, gridY);
            this.trees.push(tree);
            
            // Reduce pollution
            this.world.removePollution(gridX, gridY, 10);
            
            // Improve eco balance
            this.ecoBalance = Math.min(100, this.ecoBalance + 5);
            this.soilHealth = Math.max(0, this.soilHealth - 2); // Soil depletes with planting
            
            return true;
        } catch (error) {
            console.error('✗ Plant tree error:', error);
            return false;
        }
    }

    /**
     * Update ecosystem
     */
    update(deltaTime) {
        try {
            // Update trees
            for (let i = this.trees.length - 1; i >= 0; i--) {
                this.trees[i].update(deltaTime);
                
                if (!this.trees[i].isAlive()) {
                    this.trees.splice(i, 1);
                }
            }
            
            // Update animals
            for (let i = this.animals.length - 1; i >= 0; i--) {
                const alive = this.animals[i].update(deltaTime, this.world);
                
                if (!alive) {
                    this.animals.splice(i, 1);
                }
            }
            
            // Spawn new animals occasionally
            if (Math.random() < 0.001 && this.animals.length < 10) {
                const types = ['rabbit', 'deer', 'bird'];
                const type = types[Math.floor(Math.random() * types.length)];
                const x = Math.random() * this.world.gridWidth;
                const y = Math.random() * this.world.gridHeight;
                this.animals.push(new Animal(x, y, type));
            }
            
            // Spread tree seeds
            if (Math.random() < 0.02 && this.trees.length > 0) {
                const tree = this.trees[Math.floor(Math.random() * this.trees.length)];
                if (tree.age > 20) {
                    const angle = Math.random() * Math.PI * 2;
                    const distance = Math.random() * 3 + 1;
                    const newX = Math.round(tree.gridX + Math.cos(angle) * distance);
                    const newY = Math.round(tree.gridY + Math.sin(angle) * distance);
                    
                    const tile = this.world.getTile(newX, newY);
                    if (tile && tile.type !== this.world.TILE_TYPES.WATER && tile.type !== this.world.TILE_TYPES.ROCK) {
                        this.plantTree(newX, newY);
                    }
                }
            }
            
            // Update ecosystem balance
            this.updateEcoBalance();
            
        } catch (error) {
            console.error('✗ Ecosystem update error:', error);
        }
    }

    /**
     * Update ecosystem balance based on world state
     */
    updateEcoBalance() {
        // Balance affected by trees, animals, and pollution
        const treeBonus = Math.min(30, this.trees.length * 2);
        const animalBonus = Math.min(20, this.animals.length * 2);
        const pollutionPenalty = this.world.getPollutionLevel() * 0.5;
        
        this.ecoBalance = 30 + treeBonus + animalBonus - pollutionPenalty;
        this.ecoBalance = Math.max(0, Math.min(100, this.ecoBalance));
        
        // Soil health decreases with pollution, increases with trees
        const treeBonus2 = Math.min(20, this.trees.length);
        const pollutionPenalty2 = this.world.getPollutionLevel() * 0.3;
        
        this.soilHealth = 75 + treeBonus2 - pollutionPenalty2;
        this.soilHealth = Math.max(0, Math.min(100, this.soilHealth));
        
        // Biodiversity based on animal count
        this.biodiversity = Math.min(100, this.animals.length * 10);
    }

    /**
     * Render ecosystem entities
     */
    render(ctx) {
        try {
            // Render trees
            for (const tree of this.trees) {
                tree.render(ctx, this.world.getDimensions().tileSize);
            }
            
            // Render animals
            for (const animal of this.animals) {
                animal.render(ctx, this.world.getDimensions().tileSize);
            }
            
        } catch (error) {
            console.error('✗ Ecosystem render error:', error);
        }
    }

    /**
     * Get ecosystem stats
     */
    getStats() {
        return {
            ecoBalance: this.ecoBalance,
            soilHealth: this.soilHealth,
            biodiversity: this.biodiversity,
            treeCount: this.trees.length,
            animalCount: this.animals.length
        };
    }

    /**
     * Get eco balance
     */
    getEcoBalance() {
        return this.ecoBalance;
    }

    /**
     * Get soil health
     */
    getSoilHealth() {
        return this.soilHealth;
    }

    /**
     * Get animal count
     */
    getAnimalCount() {
        return this.animals.length;
    }

    /**
     * Get tree count
     */
    getTreeCount() {
        return this.trees.length;
    }
}

// Export for use in main.js
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Ecosystem, Tree, Animal };
}

