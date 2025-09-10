# HTML5 Dice Board Game

A production-ready, white-label HTML5 dice-rolling board game designed for web applications. Features a 2:3 aspect ratio layout with customizable themes, branding, and engaging gameplay mechanics.

## Features

### 🎲 Core Gameplay
- **5x5 Tile Grid**: 20 interactive tiles arranged in a loop pattern
- **Dice Rolling**: 3D animated dice with smooth rolling animations
- **Player Movement**: Animated token movement across the board
- **Tile Interactions**: Different tile types with unique behaviors

### 🎯 Tile Types
- **START**: Starting position and lap completion rewards
- **QUIZ**: Interactive quiz questions with point rewards
- **INFO**: Educational content and tips
- **CHANCES**: Spinning wheel for random point rewards
- **BLANK**: Safe spaces with no action required

### 🎨 Customization
- **White-label Ready**: Fully customizable branding and themes
- **Multiple Themes**: Default, Dark, Corporate, and Gaming themes
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **CSS Variables**: Easy color and styling customization

### 🏆 Scoring System
- **Points Tracking**: Real-time point accumulation
- **Reward Redemption**: Exchange points for virtual rewards
- **Progress Tracking**: Game history and statistics
- **Achievement System**: Badges and milestones

## File Structure

```
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and themes
├── script.js           # Game logic and interactions
└── README.md           # Documentation
```

## Quick Start

1. **Open the Game**: Simply open `index.html` in a web browser
2. **Roll the Dice**: Click the dice to roll and move your token
3. **Interact with Tiles**: Land on different tiles for various rewards
4. **Earn Points**: Answer quizzes and spin the chance wheel
5. **Redeem Rewards**: Exchange points for virtual prizes

## Customization Guide

### Theme Customization

The game supports multiple built-in themes. To apply a theme:

```javascript
// Apply a theme programmatically
window.customizer.applyTheme('corporate');
```

Available themes:
- `default`: Bright, colorful theme
- `dark`: Dark mode with high contrast
- `corporate`: Professional blue and white theme
- `gaming`: Purple and gold gaming theme

### Branding Customization

```javascript
// Customize branding
window.customizer.customizeBranding(
    'https://yourcompany.com/logo.png',  // Logo URL
    'Your Company Name',                 // Company name
    'Your Game Title'                    // Game title
);
```

### CSS Variables

Customize colors by modifying CSS variables in `styles.css`:

```css
:root {
    --primary-color: #FFD700;      /* Main brand color */
    --secondary-color: #FF6B35;    /* Accent color */
    --accent-color: #4ECDC4;       /* Highlight color */
    --text-color: #2C3E50;         /* Text color */
    --background-color: #FFF8DC;   /* Background color */
}
```

## Game Configuration

### Tile Layout

The game uses a 5x5 grid with 20 interactive tiles:

```
[ T01 ][ T02 ][ T03 ][ T04 ][ T05 ]
[ T20 ][     ][     ][     ][ T06 ]
[ T19 ][     ][CENTER][     ][ T07 ]
[ T18 ][     ][     ][     ][ T08 ]
[ T17 ][ T16 ][ T15 ][ T14 ][ T09 ]
```

### Tile Types Configuration

```javascript
// Tile type mapping
const tileTypes = {
    1: 'start',     // Starting position
    2: 'quiz',      // Quiz questions
    3: 'blank',     // Safe space
    4: 'quiz',      // Quiz questions
    5: 'chances',   // Random points
    6: 'quiz',      // Quiz questions
    7: 'blank',     // Safe space
    8: 'quiz',      // Quiz questions
    9: 'info',      // Information
    10: 'quiz',     // Quiz questions
    11: 'blank',    // Safe space
    12: 'quiz',     // Quiz questions
    13: 'info',     // Information
    14: 'quiz',     // Quiz questions
    15: 'blank',    // Safe space
    16: 'quiz',     // Quiz questions
    17: 'info',     // Information
    18: 'quiz',     // Quiz questions
    19: 'blank',    // Safe space
    20: 'quiz'      // Quiz questions
};
```

## API Reference

### DiceBoardGame Class

Main game controller with the following methods:

#### `rollDice()`
Rolls the dice and moves the player token.

#### `movePlayer(steps)`
Moves the player token by the specified number of steps.

#### `handleTileInteraction(position)`
Handles interactions when landing on a tile.

#### `openModal(modalId)`
Opens a modal dialog.

#### `closeModal(modalId)`
Closes a modal dialog.

#### `showNotification(message, type)`
Shows a notification message.

### GameCustomizer Class

Handles theme and branding customization:

#### `applyTheme(theme)`
Applies a predefined theme.

#### `customizeBranding(logoUrl, companyName, gameTitle)`
Customizes branding elements.

## Browser Compatibility

- **Chrome**: 60+
- **Firefox**: 55+
- **Safari**: 12+
- **Edge**: 79+

## Performance

- **Lightweight**: ~50KB total file size
- **Fast Loading**: Optimized CSS and JavaScript
- **Smooth Animations**: Hardware-accelerated transitions
- **Responsive**: Works on all screen sizes

## Integration

### Embedding in Existing Websites

```html
<iframe src="dice-game/index.html" 
        width="100%" 
        height="600px" 
        frameborder="0">
</iframe>
```

### API Integration

```javascript
// Listen for game events
window.addEventListener('gameEvent', (event) => {
    console.log('Game event:', event.detail);
});

// Custom quiz questions
window.game.quizQuestions = [
    {
        question: "Your custom question?",
        answers: ["Option A", "Option B", "Option C", "Option D"],
        correct: 1
    }
];
```

## License

This project is open source and available under the MIT License.

## Support

For customization requests or technical support, please contact your development team.

---

**Built with ❤️ for engaging user experiences**
