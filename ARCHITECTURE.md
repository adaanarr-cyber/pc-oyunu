# 🏗️ EcoGenesis - Architecture & Development Guide

## System Overview

**EcoGenesis** is built on a modular, event-driven architecture using vanilla JavaScript and HTML5 Canvas. The game follows a classic game engine pattern with separate systems for rendering, logic, and state management.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────┐
│                    HTML5 Canvas                          │
│                   (Rendering Layer)                      │
└─────────────────────────────────────────────────────────┘
                           ▲
                           │
┌─────────────────────────────────────────────────────────┐
│                    Game Engine                           │
│  (Main Loop, Delta Time, Event Handling)               │
└─────────────────────────────────────────────────────────┘
                           ▲
        ┌──────────────────┼──────────────────┐
        │                  │                  │
        ▼                  ▼                  ▼
    ┌────────┐        ┌────────┐        ┌────────┐
    │ World  │        │ Player │        │Ecosystem
    │ System │        │ System │        │ System │
    └────────┘        └────────┘        └────────┘
        │                  │                  │
        └──────────────────┼──────────────────┘
                           │
                           ▼
                      ┌──────────┐
                      │   UI     │
                      │ System   │
                      └──────────┘
```

## Core Modules

### 1. Game Engine (`engine.js`)

**Responsibility:** Main game loop, timing, and system coordination

**Key Classes:**
- `GameEngine` - Main game controller

**Key Methods:**
- `init(world, player, ecosystem, ui)` - Initialize all systems
- `start()` - Begin game loop
- `update(deltaTime)` - Update all systems
- `render()` - Render all systems
- `togglePause()` - Pause/resume game

**Key Properties:**
- `isRunning` - Game loop status
- `isPaused` - Pause state
- `frameCount` - Total frames rendered
- `deltaTime` - Time since last frame
- `fps` - Target frames per second

**Flow:**
```
requestAnimationFrame
    ↓
calculateDeltaTime
    ↓
update(deltaTime)
    ├── player.update()
    ├── ecosystem.update()
    └── world.update()
    ↓
render()
    ├── world.render()
    ├── ecosystem.render()
    ├── player.render()
    └── ui.render()
    ↓
requestAnimationFrame (repeat)
```

### 2. World System (`world.js`)

**Responsibility:** Terrain generation, tile management, and world state

**Key Classes:**
- `World` - World manager

**Tile Types:**
```javascript
TILE_TYPES = {
    GRASS: 0,      // Default terrain
    SOIL: 1,       // Plantable, harvestable
    WATER: 2,      // Non-plantable, visual landmark
    ROCK: 3,       // Non-plantable, obstacle
    POLLUTION: 4   // Degraded tile
}
```

**Tile Properties:**
```javascript
{
    type: Number,              // Tile type
    health: Number,            // 0-100
    pollutionAmount: Number,   // 0-100
    moisture: Number           // 0-100
}
```

**Key Methods:**
- `getTile(x, y)` - Get tile at position
- `setTile(x, y, type)` - Set tile type
- `addPollution(x, y, amount)` - Add pollution
- `removePollution(x, y, amount)` - Clean pollution
- `getGridPosition(pixelX, pixelY)` - Convert pixel to grid
- `getPixelPosition(gridX, gridY)` - Convert grid to pixel

**World Generation:**
- Uses pseudo-random noise pattern
- Distributes water, rock, soil, and grass
- Creates natural-looking terrain
- Deterministic (same seed = same world)

### 3. Player System (`player.js`)

**Responsibility:** Player character, movement, and actions

**Key Classes:**
- `Player` - Player character controller

**Inventory:**
```javascript
{
    wood: Number,
    soil: Number,
    water: Number,
    seeds: Number
}
```

**Key Methods:**
- `update(deltaTime)` - Update player state
- `handleInput(deltaTime)` - Process keyboard input
- `plantTree()` - Plant tree at current location
- `cleanPollution()` - Clean pollution in radius
- `harvest()` - Gather resources from nearby tiles
- `getGridPosition()` - Get player position
- `getInventory()` - Get inventory contents
- `getEnergy()` - Get energy level

**Movement System:**
- Grid-based positioning with smooth interpolation
- Speed: 4 tiles per second
- Collision detection with world bounds
- Supports WASD and arrow keys

**Action System:**
- Cooldown-based (prevents spam)
- Energy-based (limits actions)
- Radius-based (affects nearby tiles)
- Feedback through UI messages

**Cooldowns:**
- Plant: 0.5 seconds
- Clean: 0.8 seconds
- Harvest: 0.6 seconds

### 4. Ecosystem System (`ecosystem.js`)

**Responsibility:** Trees, animals, and ecosystem dynamics

**Key Classes:**
- `Ecosystem` - Ecosystem manager
- `Tree` - Tree entity
- `Animal` - Animal entity

#### Tree Class

**Properties:**
```javascript
{
    gridX: Number,
    gridY: Number,
    age: Number,           // 0-100
    health: Number,        // 0-100
    size: Number,          // Visual size
    growthRate: Number,    // Age increase per second
    color: String          // Hex color
}
```

**Behavior:**
- Grows over time (0-100 age)
- Size increases with age
- Dies of old age (age >= 100)
- Spreads seeds to nearby tiles
- Reduces pollution in surrounding area

#### Animal Class

**Properties:**
```javascript
{
    gridX: Number,
    gridY: Number,
    type: String,          // 'rabbit', 'deer', 'bird'
    age: Number,
    health: Number,
    hunger: Number,
    size: Number,
    speed: Number,
    color: String
}
```

**Behavior:**
- Random movement patterns
- Hunger and energy systems
- Natural lifespan (max age)
- Dies if health depletes
- Moves towards random targets

**Animal Types:**
- **Rabbit** (tan) - Small, fast
- **Deer** (brown) - Medium, moderate speed
- **Bird** (gold) - Small, fast

#### Ecosystem Class

**Key Methods:**
- `plantTree(x, y)` - Plant new tree
- `update(deltaTime)` - Update all entities
- `updateEcoBalance()` - Calculate ecosystem health
- `getStats()` - Get ecosystem statistics
- `getEcoBalance()` - Get eco-balance percentage
- `getSoilHealth()` - Get soil health percentage
- `getAnimalCount()` - Get number of animals
- `getTreeCount()` - Get number of trees

**Ecosystem Balance Calculation:**
```
ecoBalance = 30 + treeBonus + animalBonus - pollutionPenalty
           = 30 + (trees × 2) + (animals × 2) - (pollution × 0.5)
```

**Soil Health Calculation:**
```
soilHealth = 75 + treeBonus - pollutionPenalty
           = 75 + (trees) - (pollution × 0.3)
```

### 5. UI System (`ui.js`)

**Responsibility:** HUD, stats display, and user interface

**Key Classes:**
- `UI` - UI manager

**Key Methods:**
- `update(deltaTime)` - Update UI state
- `updateStats()` - Update DOM elements
- `render(ctx)` - Render on-canvas UI
- `setMessage(message)` - Set status message
- `renderInventory(ctx)` - Draw inventory panel
- `renderDebugInfo(ctx)` - Draw debug information

**DOM Elements Updated:**
- `eco-value` - Eco balance percentage
- `eco-balance-fill` - Eco balance bar
- `soil-value` - Soil health percentage
- `soil-health-fill` - Soil health bar
- `pollution-value` - Pollution percentage
- `pollution-fill` - Pollution bar
- `wildlife-count` - Number of animals
- `tree-count` - Number of trees
- `game-message` - Status message

**On-Canvas Displays:**
- Inventory panel (top-left)
- Energy bar
- Debug info (top-right)
- Player position
- Entity counts

## Data Flow

### Update Cycle
```
Engine.update(deltaTime)
├── Player.update(deltaTime)
│   ├── handleInput()
│   ├── updateCooldowns()
│   └── regenerateEnergy()
├── Ecosystem.update(deltaTime)
│   ├── updateTrees()
│   ├── updateAnimals()
│   ├── spreadSeeds()
│   └── updateEcoBalance()
└── World.update(deltaTime)
    └── naturalRecovery()
```

### Render Cycle
```
Engine.render()
├── World.render(ctx)
│   └── renderTile() for each tile
├── Ecosystem.render(ctx)
│   ├── renderTrees()
│   └── renderAnimals()
├── Player.render(ctx)
│   └── drawPlayerCircle()
└── UI.render(ctx)
    ├── renderInventory()
    └── renderDebugInfo()
```

## Event System

### Keyboard Events
```javascript
window.keysPressed = {
    'arrowup': boolean,
    'arrowdown': boolean,
    'arrowleft': boolean,
    'arrowright': boolean,
    'w': boolean,
    'a': boolean,
    's': boolean,
    'd': boolean,
    'p': boolean,
    'c': boolean,
    'h': boolean,
    ' ': boolean
}
```

### Global References
```javascript
window.gameEngine      // Main game engine
window.gameWorld       // World system
window.gamePlayer      // Player system
window.gameEcosystem   // Ecosystem system
window.gameUI          // UI system
window.keysPressed     // Keyboard state
```

## Performance Considerations

### Optimization Techniques
1. **Dirty Rectangle Updates** - Only redraw changed areas
2. **Entity Pooling** - Reuse entity objects when possible
3. **Spatial Hashing** - Efficient collision detection
4. **Level of Detail** - Reduce detail for distant objects
5. **Caching** - Cache computed values

### Current Limitations
- Max 30x30 grid for optimal performance
- Max 100 animals before slowdown
- Max 500 trees before slowdown
- 60 FPS target (adaptive)

### Profiling
Use browser DevTools to profile:
1. Open Developer Tools (F12)
2. Go to Performance tab
3. Record gameplay
4. Analyze frame times and bottlenecks

## Extension Points

### Adding New Tile Types
```javascript
// In world.js TILE_TYPES
TILE_TYPES = {
    // ... existing types
    LAVA: 5,
    ICE: 6,
    SAND: 7
}

// In renderTile()
case this.TILE_TYPES.LAVA:
    color = '#ff4500';
    break;
```

### Adding New Animals
```javascript
// In ecosystem.js
class Predator extends Animal {
    constructor(gridX, gridY) {
        super(gridX, gridY, 'predator');
        this.huntingRange = 5;
        this.speed = 2;
    }
    
    update(deltaTime, world) {
        // Custom hunting logic
        super.update(deltaTime, world);
    }
}
```

### Adding New Player Actions
```javascript
// In player.js
buildStructure() {
    if (this.buildCooldown > 0) return false;
    
    // Building logic here
    
    this.buildCooldown = 1.0;
    return true;
}

// In handleInput()
if (keys['b']) {
    this.buildStructure();
}
```

### Adding New UI Elements
```javascript
// In index.html
<div id="new-stat">
    <label>New Stat:</label>
    <span id="new-stat-value">0</span>
</div>

// In ui.js
this.newStatEl = document.getElementById('new-stat-value');

// In updateStats()
if (this.newStatEl) {
    this.newStatEl.textContent = newValue;
}
```

## Error Handling

### Try-Catch Strategy
- Wrap update/render cycles
- Log errors to console
- Display user-friendly messages
- Prevent cascade failures

### Common Errors
| Error | Cause | Solution |
|-------|-------|----------|
| "Canvas not found" | Missing canvas element | Check HTML |
| "Cannot read property of undefined" | Uninitialized system | Check init order |
| "Null pointer exception" | Missing entity | Add null checks |
| "Out of bounds" | Invalid grid position | Add boundary checks |

## Code Style Guidelines

### Naming Conventions
- **Classes:** PascalCase (Player, World)
- **Methods:** camelCase (getGridPosition)
- **Properties:** camelCase (gridX, tileSize)
- **Constants:** UPPER_SNAKE_CASE (TILE_TYPES)
- **Private:** Prefix with underscore (_privateMethod)

### Comments
```javascript
/**
 * Brief description of what this does
 * 
 * @param {Type} paramName - Description
 * @returns {Type} Description of return value
 */
method(paramName) {
    // Implementation
}
```

### Code Organization
1. Class definition
2. Constructor
3. Public methods
4. Private methods
5. Getters/setters
6. Static methods

## Testing Strategy

### Manual Testing Checklist
- [ ] Game initializes without errors
- [ ] Player can move in all directions
- [ ] Player can plant trees
- [ ] Player can clean pollution
- [ ] Player can harvest resources
- [ ] Trees grow and spread
- [ ] Animals move and reproduce
- [ ] Eco-balance updates correctly
- [ ] UI displays correct values
- [ ] Pause/resume works
- [ ] No memory leaks after 10 minutes

### Browser Testing
- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari
- [ ] Edge
- [ ] Mobile browsers

## Future Improvements

### Short-term
- [ ] Sound effects and music
- [ ] Particle effects
- [ ] More detailed animations
- [ ] Additional biomes
- [ ] Weather system

### Medium-term
- [ ] Save/load system
- [ ] Multiplayer (local co-op)
- [ ] Achievement system
- [ ] Difficulty levels
- [ ] Custom world generation

### Long-term
- [ ] 3D graphics (WebGL)
- [ ] Advanced AI
- [ ] Procedural content
- [ ] Modding support
- [ ] Mobile app version

---

**For questions or contributions, see README.md**

