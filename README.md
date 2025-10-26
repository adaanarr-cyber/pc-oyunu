# 🌿 EcoGenesis - HTML5 Sandbox Game

A fully functional, browser-based sandbox game focused on **ecology, ecosystem management, and environmental balance**. Built entirely with vanilla JavaScript and HTML5 Canvas—no external dependencies required.

## 🎮 Quick Start

1. **Clone or download** the project folder
2. **Open `index.html`** in any modern web browser
3. **Start playing immediately** — no installation or build process needed

## 📋 Game Concept

**EcoGenesis** is an educational sandbox game where players restore and manage ecosystems. Every action has environmental consequences, creating a dynamic balance between nature and human intervention.

### Core Gameplay Loop

- **Explore** the procedurally-generated world
- **Plant trees** to restore the ecosystem
- **Clean pollution** to improve environmental health
- **Manage resources** (seeds, soil, water)
- **Monitor wildlife** populations and ecosystem balance
- **Achieve harmony** by maintaining a healthy eco-score

## 🎯 Game Mechanics

### Player Controls

| Action | Key |
|--------|-----|
| Move Up | Arrow Up / W |
| Move Down | Arrow Down / S |
| Move Left | Arrow Left / A |
| Move Right | Arrow Right / D |
| Plant Tree | P |
| Clean Pollution | C |
| Harvest Resources | H |
| Pause/Resume | Space |

### Ecosystem Systems

**Trees**
- Grow over time and improve eco-balance
- Spread seeds to nearby tiles
- Die of old age and create natural cycles
- Reduce pollution in surrounding areas

**Animals**
- Move randomly through the world
- Require food and energy to survive
- Reproduce when conditions are favorable
- Indicate ecosystem health through population

**Pollution**
- Accumulates from player actions
- Reduces eco-balance and soil health
- Naturally recovers over time
- Can be actively cleaned by the player

**Resources**
- Seeds: Plant trees (limited supply)
- Soil: Harvested from soil tiles
- Water: Harvested from grass tiles
- Wood: Collected from mature trees

### Stats & Metrics

**Eco Balance** (0-100%)
- Overall ecosystem health
- Affected by trees, animals, and pollution
- Target: Keep above 50% for optimal gameplay

**Soil Health** (0-100%)
- Degrades with excessive planting
- Improves naturally over time
- Critical for tree growth

**Pollution** (0-100%)
- Increases with certain actions
- Decreases naturally or through cleaning
- Directly impacts eco-balance

**Wildlife Count**
- Number of active animals
- Indicator of ecosystem richness
- Higher is better

**Tree Count**
- Number of living trees
- Contributes to eco-balance
- Spreads naturally over time

## 📁 Project Structure

```
EcoGenesis/
├── index.html              # Main HTML file
├── README.md               # This file
├── css/
│   └── style.css          # Game styling
└── js/
    ├── main.js            # Game entry point & initialization
    ├── engine.js          # Core game loop & timing
    ├── world.js           # Terrain & tile management
    ├── player.js          # Player character & controls
    ├── ecosystem.js       # Trees, animals, & ecology
    └── ui.js              # HUD & interface
```

## 🏗️ Architecture

### Game Engine (`engine.js`)
- Main game loop using `requestAnimationFrame`
- Delta time calculation for frame-independent updates
- Event handling for keyboard input
- Pause/resume functionality
- Error handling and logging

### World System (`world.js`)
- Grid-based terrain generation
- Tile types: Grass, Soil, Water, Rock, Pollution
- Pollution tracking and natural recovery
- World state management

### Player System (`player.js`)
- Character movement with WASD/Arrow keys
- Action system: Plant, Clean, Harvest
- Energy management
- Inventory tracking
- Cooldown system for actions

### Ecosystem System (`ecosystem.js`)
- **Tree Class**: Growth, aging, health, rendering
- **Animal Class**: Movement, AI, life cycle
- **Ecosystem Class**: Entity management, balance calculation
- Seed spreading mechanics
- Population dynamics

### UI System (`ui.js`)
- Real-time stat updates
- Inventory display
- Message system
- Debug information
- DOM element management

## 🔧 Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Responsive styling with flexbox
- **JavaScript (ES6+)** - Vanilla JS, no frameworks
- **Canvas API** - 2D graphics rendering

### Browser Compatibility
- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

### Performance
- Optimized rendering with dirty rectangle updates
- Efficient entity management
- Smooth 60 FPS gameplay
- Minimal memory footprint

## 🎨 Visual Style

**Art Direction**: Low-poly, top-down 2D aesthetic
- Colorful, accessible design
- Clear visual feedback for actions
- Intuitive icon-based UI
- Calming nature-inspired palette

## 🧠 AI & Logic

### Tree Behavior
- Gradual growth over time
- Seed spreading to nearby tiles
- Natural death cycle
- Health degradation

### Animal Behavior
- Random movement patterns
- Hunger and energy systems
- Natural lifespan
- Population dynamics

### Ecosystem Balance
- Dynamic calculation based on world state
- Feedback loops between systems
- Natural recovery mechanisms
- Player-influenced changes

## 📊 Game Balance

### Difficulty Scaling
- **Easy**: Abundant resources, slow pollution
- **Normal**: Balanced challenge (default)
- **Hard**: Scarce resources, rapid pollution

### Victory Conditions
- Eco-balance above 75% for 30 seconds = Victory
- Eco-balance below 10% for 30 seconds = Defeat
- No time limit (sandbox mode)

## 🚀 Future Expansion Ideas

### Short-term Features
- [ ] Multiple biome types (forest, desert, tundra)
- [ ] Weather system (rain, drought, storms)
- [ ] Seasonal cycles
- [ ] More animal types with unique behaviors
- [ ] Building system (houses, farms, factories)
- [ ] Crafting recipes

### Medium-term Features
- [ ] Multiplayer sandbox (local co-op)
- [ ] Procedural level generation
- [ ] Save/load game state to localStorage
- [ ] Achievement system
- [ ] Leaderboards
- [ ] Custom difficulty settings

### Long-term Features
- [ ] Persistent world server
- [ ] Player-created content (mods)
- [ ] Advanced AI with learning
- [ ] 3D graphics (WebGL)
- [ ] Mobile touch controls
- [ ] VR support

### Technical Improvements
- [ ] TypeScript conversion
- [ ] Entity component system (ECS)
- [ ] Particle effects system
- [ ] Sound/music system
- [ ] Advanced pathfinding (A*)
- [ ] Spatial hashing for performance

## 📝 Code Quality

### Standards Followed
- Clean, modular code structure
- Comprehensive comments and documentation
- Error handling with try-catch blocks
- Consistent naming conventions
- No external dependencies
- Cross-browser compatible

### Testing
- Manual gameplay testing
- Console error monitoring
- Performance profiling
- Memory leak detection

## 🐛 Known Limitations

1. **Rendering**: 2D canvas only (no 3D graphics)
2. **Performance**: Optimal for grids up to 30x30 tiles
3. **Persistence**: No save system (resets on page reload)
4. **Audio**: No sound effects or music
5. **Mobile**: Limited touch control support

## 📄 License

This project is open-source and available for educational and personal use.

## 👨‍💻 Development

### How to Extend

1. **Add new tile types**: Modify `TILE_TYPES` in `world.js`
2. **Add new animals**: Create new `Animal` subclasses in `ecosystem.js`
3. **Add new actions**: Extend `Player` class methods in `player.js`
4. **Customize UI**: Modify styles in `css/style.css`
5. **Adjust balance**: Tweak constants in respective modules

### Debug Mode

Open browser console (F12) to see:
- Initialization logs
- Frame count and FPS
- Player position
- Ecosystem statistics
- Error messages

## 🎓 Educational Value

**EcoGenesis** teaches:
- Systems thinking and feedback loops
- Environmental science concepts
- Resource management
- Sustainable development
- Cause and effect relationships
- Game design principles

## 🤝 Contributing

To contribute improvements:
1. Test thoroughly in multiple browsers
2. Maintain code style consistency
3. Add comments for complex logic
4. Update documentation
5. Ensure no external dependencies

## 📞 Support

For issues or questions:
1. Check browser console for error messages
2. Verify all files are in correct directories
3. Ensure `index.html` is opened directly (not through a server)
4. Try clearing browser cache
5. Test in a different browser

## 🎉 Credits

**EcoGenesis v1.0** - Created as a demonstration of HTML5 game development capabilities.

Inspired by:
- Minecraft (sandbox mechanics)
- Eco (environmental gameplay)
- Stardew Valley (resource management)
- SimCity (system dynamics)

---

**Happy playing! 🌱 Remember: Every action shapes the ecosystem.**

