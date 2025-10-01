# Treasure Hunt Quiz Game

## Overview

A fully frontend treasure hunt-themed quiz game built with vanilla HTML, CSS, and JavaScript. Players guess celebrities/personalities based on progressive clues revealed over time. The game features a treasure map aesthetic with parchment scrolls, gold accents, and animated clue reveals. No backend, frameworks, or external dependencies are required - the entire game runs in the browser.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Single Page Application (SPA)**
- Problem: Need to create an interactive quiz game without page reloads
- Solution: Screen-based navigation using CSS display toggling and JavaScript state management
- Approach: Three main screens (start, game, results) controlled by adding/removing 'active' CSS class
- Rationale: Keeps the entire game state in memory, provides smooth transitions without server requests

**State Management**
- Problem: Track game progress, current celebrity, clues shown, and team information
- Solution: JavaScript object-based state management with global variables
- Implementation: Variables track current celebrity index, clue number, shuffled data arrays, and team name
- Rationale: Simple and sufficient for a small-scale game without need for complex state libraries

**Timer System**
- Problem: Display each clue for exactly 20 seconds with visual feedback
- Solution: setInterval-based timer with CSS animation for progress bar
- Implementation: Timer fill div with width transition, automatic progression to next clue
- Rationale: Provides visual countdown feedback and automatic game progression

**Randomization Strategy**
- Problem: Game must be unpredictable across sessions
- Solution: Fisher-Yates shuffle algorithm applied to both celebrity order and individual clues
- Implementation: Shuffle celebrities array on game start, shuffle each celebrity's clues before display
- Rationale: Ensures true randomization, prevents pattern memorization across multiple plays

### Data Architecture

**In-Memory Data Storage**
- Problem: Store quiz content (celebrities and clues) without a database
- Solution: JavaScript array of objects embedded in script.js
- Structure: Each celebrity object contains name and array of 5 clues
- Rationale: No backend requirement, data is read-only and doesn't need persistence

**Answer Validation**
- Problem: Accept answers regardless of case sensitivity
- Solution: toLowerCase() normalization on both input and correct answer
- Implementation: Trim whitespace and convert to lowercase before comparison
- Rationale: Improves user experience, prevents frustration from capitalization errors

### UI/UX Architecture

**Treasure Hunt Theme**
- Problem: Create immersive thematic experience
- Solution: CSS gradient backgrounds (brown/gold), parchment textures, treasure chest motifs
- Elements: Scroll animations, treasure map colors (#8B4513, #D2691E), gold accents, key/chest emojis
- Rationale: Visual theming enhances engagement and creates memorable experience

**Animation System**
- Problem: Make clue reveals feel dynamic and engaging
- Solution: CSS keyframe animations for fadeIn, scroll wrapper for clue sliding effect
- Implementation: @keyframes fadeIn with translateY, timer bar width transition
- Rationale: Smooth animations without JavaScript animation libraries, better performance

**Responsive Design**
- Problem: Work across different screen sizes
- Solution: Max-width container (900px), percentage-based widths, viewport-relative padding
- Implementation: Flexbox centering, mobile-friendly input sizing
- Rationale: Ensures playability on both desktop and mobile devices

### Game Flow Architecture

**Linear Progression Model**
- Problem: Guide players through celebrities sequentially
- Solution: State-based progression (start → clues → answer → result → next)
- Flow: Team name → Celebrity clues (5 × 20s) → Answer input → Feedback → Next celebrity
- Rationale: Simple to understand, prevents confusion, maintains game pace

**Session-Based Gameplay**
- Problem: Each playthrough should feel fresh
- Solution: Randomize on page load, no data persistence between sessions
- Implementation: Shuffle on start button click, reset on page refresh
- Rationale: Encourages replayability without complex session management

## External Dependencies

**None** - This is a fully self-contained application with:
- No external JavaScript libraries or frameworks
- No CSS frameworks (Tailwind, Bootstrap, etc.)
- No backend services or APIs
- No database connections
- No build tools or package managers

All functionality is implemented using:
- Vanilla JavaScript (ES6+)
- Pure CSS3 with animations
- Standard HTML5

The application runs directly in any modern web browser without compilation or server setup.