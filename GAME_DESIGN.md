# 🎮 EcoGenesis - Game Design Document

## Executive Summary

**EcoGenesis** is an educational sandbox game that teaches players about ecosystem management, environmental balance, and sustainable development through interactive gameplay. Players restore and maintain natural environments while managing resources and monitoring wildlife populations.

## Game Overview

| Aspect | Details |
|--------|---------|
| **Title** | EcoGenesis |
| **Genre** | Sandbox / Simulation / Educational |
| **Platform** | Web Browser (HTML5) |
| **Target Audience** | Ages 8-99, educators, environmentalists |
| **Game Mode** | Single-player sandbox (no time limit) |
| **Perspective** | 2D Top-down |
| **Art Style** | Low-poly, colorful, accessible |
| **Core Theme** | Ecology, sustainability, environmental restoration |

## Core Gameplay Loop

```
EXPLORE → OBSERVE → ACT → OBSERVE CONSEQUENCES → ADAPT
```

1. **Explore** the procedurally-generated world
2. **Observe** ecosystem state (trees, animals, pollution)
3. **Act** by planting, cleaning, or harvesting
4. **Observe Consequences** through immediate visual feedback
5. **Adapt** strategy based on ecosystem response

## Game Mechanics

### Movement System

**Controls:** Arrow Keys or WASD

**Mechanics:**
- Smooth, continuous movement
- Speed: 4 tiles per second
- Collision detection with world boundaries
- No obstacles (free movement)

**Design Rationale:** Simple, intuitive controls allow players to focus on ecosystem management rather than complex navigation.

### Planting System

**Control:** P Key

**Mechanics:**
- Plant trees at current location
- Requires 1 seed from inventory
- 0.5 second cooldown between plants
- Cannot plant on water or rock tiles
- Costs 5 energy points

**Consequences:**
- Eco-balance increases by 5 points
- Soil health decreases by 2 points
- Pollution decreases by 10 points
- Tree begins growing

**Design Rationale:** Planting is the primary way players improve the ecosystem, but has costs (energy, soil depletion) to encourage strategic thinking.

### Cleaning System

**Control:** C Key

**Mechanics:**
- Clean pollution in 3x3 radius around player
- 0.8 second cooldown
- Costs 15 energy points
- Removes 20 pollution per affected tile

**Consequences:**
- Pollution decreases
- Eco-balance increases
- Visible world becomes greener

**Design Rationale:** Active pollution cleanup provides immediate visual feedback and teaches cause-and-effect relationships.

### Harvesting System

**Control:** H Key

**Mechanics:**
- Harvest resources from adjacent tiles
- 0.6 second cooldown
- Costs 8 energy points
- Gathers from soil and grass tiles

**Resources Gained:**
- Soil tiles: +2 soil
- Grass tiles: +1 water

**Design Rationale:** Resource gathering teaches about natural resource extraction and its environmental impact.

### Energy System

**Mechanics:**
- Player starts with 100 energy
- Regenerates at 5 points per second
- Actions consume energy
- Low energy limits player effectiveness

**Energy Costs:**
| Action | Cost |
|--------|------|
| Plant Tree | 5 |
| Clean Pollution | 15 |
| Harvest | 8 |

**Design Rationale:** Energy management creates strategic decision-making and prevents action spam.

## Ecosystem Systems

### Tree System

**Growth Mechanics:**
- Initial age: 0
- Growth rate: 0.5 age per second
- Maximum age: 100
- Visual size increases with age

**Lifecycle:**
```
Planted (age 0)
    ↓
Growing (age 0-20) - Small tree
    ↓
Mature (age 20-80) - Full-size tree
    ↓
Aging (age 80-100) - Starts declining
    ↓
Dead (age > 100) - Removed from world
```

**Behaviors:**
- Spread seeds to nearby tiles (age > 20)
- Reduce pollution in surrounding area
- Improve eco-balance
- Provide visual landmarks

**Design Rationale:** Trees are the primary tool for ecosystem restoration, with natural growth cycles teaching patience and long-term planning.

### Animal System

**Types:**
1. **Rabbit** - Small, tan, fast movement
2. **Deer** - Medium, brown, moderate movement
3. **Bird** - Small, gold, fast movement

**Mechanics:**
- Random movement patterns
- Natural lifespan (max age: 50 seconds)
- Hunger increases over time
- Health decreases without food
- Population limited to 10 animals

**Behaviors:**
- Move towards random targets
- Change direction every 1-3 seconds
- Die if health reaches 0
- Die if age exceeds maximum
- Spawn naturally when conditions are favorable

**Biodiversity:**
- Indicator of ecosystem health
- Calculated as: animals × 10 (max 100%)
- Affects overall eco-balance

**Design Rationale:** Animals represent ecosystem richness and provide visual feedback on ecosystem health.

### Pollution System

**Sources:**
- Player actions (implicit)
- World degradation (over time)

**Mechanics:**
- Accumulates on tiles (0-100 per tile)
- Global pollution level (0-100%)
- Reduces eco-balance and soil health
- Naturally recovers at 0.01 per second

**Visual Feedback:**
- Tiles become darker/browner
- Eco-balance bar turns red
- Fewer animals spawn

**Cleanup:**
- Player can clean with C key
- Trees naturally reduce pollution
- Natural recovery over time

**Design Rationale:** Pollution teaches about environmental degradation and the importance of active restoration.

### Soil Health System

**Mechanics:**
- Starts at 75%
- Decreases with planting (each plant: -2%)
- Increases with trees (+1% per tree)
- Decreases with pollution (-0.3% per pollution unit)

**Consequences:**
- Low soil health reduces tree growth
- Critical for ecosystem function
- Requires balance between planting and recovery

**Design Rationale:** Soil health teaches about resource depletion and the need for sustainable practices.

## Game Balance

### Difficulty Scaling

The game automatically adjusts difficulty based on player actions:

**Easy Mode (Natural):**
- Abundant initial resources
- Slow pollution accumulation
- Fast tree growth
- Frequent animal spawning

**Normal Mode (Default):**
- Moderate resources
- Balanced pollution/recovery
- Standard growth rates
- Natural animal population

**Hard Mode (Challenging):**
- Limited resources
- Rapid pollution
- Slow growth rates
- Rare animal spawning

### Victory Conditions

**Soft Victory:**
- Eco-balance above 75% for 30 seconds
- All systems in harmony
- Thriving ecosystem

**Defeat Condition:**
- Eco-balance below 10% for 30 seconds
- Ecosystem collapse
- Game over

**Sandbox Mode (Default):**
- No time limit
- No victory/defeat
- Continuous play
- Experimentation focus

## User Interface

### HUD Elements

**Eco Stats Panel:**
- Eco Balance (0-100%)
- Soil Health (0-100%)
- Pollution Level (0-100%)
- Wildlife Count (number)
- Tree Count (number)

**Controls Panel:**
- Movement instructions
- Action key bindings
- Visual reference

**Info Panel:**
- Status messages
- Game feedback
- Notifications

**On-Canvas Display:**
- Inventory (top-left)
- Energy bar
- Debug info (top-right)

### Visual Feedback

**Immediate Feedback:**
- Trees appear instantly when planted
- Pollution visibly decreases when cleaned
- Animals move and react
- Energy bar updates in real-time

**Delayed Feedback:**
- Trees grow over time
- Eco-balance updates gradually
- Animals reproduce/die
- World state evolves

**Design Rationale:** Immediate feedback maintains engagement; delayed feedback teaches cause-and-effect.

## Educational Value

### Learning Objectives

Players learn about:

1. **Systems Thinking**
   - Interconnected systems
   - Feedback loops
   - Cause and effect

2. **Environmental Science**
   - Ecosystem components
   - Biodiversity importance
   - Pollution impact
   - Resource management

3. **Sustainability**
   - Long-term planning
   - Resource limits
   - Balance and harmony
   - Environmental restoration

4. **Game Design**
   - Mechanics and dynamics
   - Player agency
   - Feedback systems
   - Engagement loops

### Curriculum Integration

**Suitable for:**
- Environmental Science classes
- Biology lessons
- Sustainability education
- Game Design courses
- STEM education

**Age Groups:**
- Elementary (8-12): Basic mechanics
- Middle School (12-16): Complex systems
- High School (16-18): Advanced analysis
- University: Research and modding

## Narrative & Themes

### Core Message

> "Every action shapes the ecosystem. Balance nature. Achieve harmony."

### Environmental Themes

1. **Restoration** - Rebuilding damaged ecosystems
2. **Balance** - Finding equilibrium in nature
3. **Consequence** - Understanding impact of actions
4. **Sustainability** - Long-term thinking
5. **Biodiversity** - Importance of variety

### Emotional Tone

- **Hopeful** - Players can improve the world
- **Peaceful** - Calming nature-inspired aesthetic
- **Engaging** - Satisfying feedback loops
- **Educational** - Learning through play
- **Empowering** - Player agency and impact

## Art & Audio Design

### Visual Style

**Color Palette:**
- **Primary:** Green (#4ade80) - Growth, life
- **Secondary:** Blue (#4da6ff) - Water
- **Accent:** Brown (#8b7355) - Soil, earth
- **Warning:** Red (#ef4444) - Pollution, danger

**Aesthetic:**
- Low-poly, simple shapes
- Grid-based world
- Flat design
- Accessible, colorful
- No realistic graphics

### Audio Design (Future)

**Planned Audio:**
- Ambient nature sounds
- Tree planting sound effect
- Cleaning sound effect
- Animal sounds
- Background music

**Current Status:** No audio (future enhancement)

## Technical Architecture

### Technology Stack
- HTML5 Canvas for rendering
- Vanilla JavaScript (ES6+)
- CSS3 for styling
- No external dependencies

### Performance Targets
- 60 FPS gameplay
- Sub-100ms input latency
- <50MB memory usage
- Instant load time

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Monetization & Distribution

### Business Model
- **Free-to-play** (no ads, no paywalls)
- Open-source
- Educational focus
- Community-driven

### Distribution Channels
- GitHub (source code)
- Web hosting (playable version)
- Educational platforms
- Game repositories

## Future Expansion

### Phase 2 Features
- [ ] Multiple biomes (forest, desert, tundra)
- [ ] Weather system (rain, drought, storms)
- [ ] Seasonal cycles
- [ ] Building system (houses, farms)
- [ ] Crafting recipes

### Phase 3 Features
- [ ] Multiplayer sandbox (local co-op)
- [ ] Save/load system
- [ ] Achievement system
- [ ] Leaderboards
- [ ] Custom difficulty settings

### Phase 4 Features
- [ ] Persistent world server
- [ ] Player-created content
- [ ] Advanced AI
- [ ] 3D graphics (WebGL)
- [ ] Mobile app

## Success Metrics

### Engagement Metrics
- Average play session: 15+ minutes
- Player retention: 40%+ after 1 week
- Ecosystem restoration rate: 70%+ success

### Educational Metrics
- Learning objective achievement: 80%+
- Student engagement: High
- Teacher satisfaction: 4.5/5 stars
- Curriculum integration: Easy

### Technical Metrics
- Load time: <2 seconds
- FPS stability: 55-60 FPS
- Crash rate: <1%
- Browser compatibility: 95%+

## Conclusion

**EcoGenesis** combines engaging gameplay with educational value, teaching players about ecosystem management and environmental sustainability. Through intuitive mechanics and immediate feedback, players learn systems thinking while enjoying a peaceful, rewarding sandbox experience.

The game's modular architecture allows for easy expansion and customization, making it suitable for educational use, modding communities, and further development.

---

**Version:** 1.0  
**Last Updated:** October 2025  
**Status:** Released

