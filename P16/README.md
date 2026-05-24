# GameVerse - Gaming Platform Landing Page

A modern, interactive gaming platform landing page featuring a leaderboard, player stats, animated counters, game cards, and interactive UI elements.

## Features

### 🎮 Core Components

1. **Navigation Bar**
   - Sticky navigation with smooth scrolling
   - Logo with gradient effect
   - Quick links to all sections

2. **Hero Section**
   - Animated title and subtitle
   - Call-to-action button with hover effects
   - Floating 3D cube with mouse tracking

3. **Player Stats Dashboard**
   - Real-time animated counters
   - Four stat cards: Games, Wins, Achievements, Streak
   - Smooth number animations when stats update
   - Interactive hover effects

4. **Global Leaderboard**
   - Top 10 players with rankings
   - Filter buttons: Overall, Weekly, Monthly
   - Player avatars with initials
   - Score display with formatting
   - Level badges with gradient backgrounds
   - Hover effects revealing player cards
   - Refresh button to simulate score updates

5. **Game Cards Showcase**
   - 6 featured games with gradient backgrounds
   - Game title, description, player count, and rating
   - Animated gradient shine effects on hover
   - "Play Now" buttons with launch simulation
   - Responsive grid layout

6. **Score Simulator**
   - Select game and difficulty level
   - Simulate gameplay with score calculation
   - Dynamic score multipliers based on difficulty:
     - Easy: 1x
     - Medium: 1.5x
     - Hard: 2.5x
     - Insane: 4x
   - Animated result display
   - Auto-updates player stats

7. **Interactive Animations**
   - Smooth hover transitions on all elements
   - Floating animations
   - Scale and translate effects
   - Shine effect on game cards
   - Animated counters with easing
   - Scroll-based reveal animations

### 🎨 Design Features

- **Color Scheme**: Dark gaming aesthetic with vibrant neon accents
- **Gradients**: Multi-color gradients throughout
- **Backdrop Blur**: Modern glass-morphism effects
- **Responsive Design**: Mobile-friendly layout
- **Custom Scrollbar**: Gradient-styled scrollbar
- **Animations**: Smooth transitions and keyframe animations

### ⚙️ JavaScript Functionality

- **Counter Animation**: Eased number counting from 0 to target
- **Leaderboard Management**: Dynamic ranking system
- **Score Simulation**: Random score generation with multipliers
- **Event Listeners**: Interactive button handling
- **Scroll Detection**: Lazy animation triggers
- **Mouse Tracking**: 3D cube rotation effect
- **Data Management**: Player stats updates
- **Easter Egg**: Click logo 5 times for surprise effect

### 📱 Responsive Breakpoints

- **Desktop**: Full multi-column layouts
- **Tablet (768px)**: Adjusted grid columns
- **Mobile (480px)**: Single column stacked layouts

## File Structure

```
P16/
├── index.html       # Main HTML structure
├── styles.css       # Complete styling with animations
├── script.js        # Interactive functionality
└── README.md        # This file
```

## How to Use

1. **Open the Page**: Open `index.html` in a web browser
2. **View Stats**: Scroll to the "Your Gaming Stats" section to see animated counters
3. **Check Leaderboard**: Filter rankings by Overall, Weekly, or Monthly
4. **Refresh Rankings**: Click the "🔄 Refresh Rankings" button to simulate score updates
5. **Explore Games**: Browse featured games with hover animations
6. **Simulate Gameplay**: Select a game and difficulty to simulate a score

## Interaction Guide

### Buttons
- **Start Playing Now**: Displays a launching message
- **Filter Buttons**: Switch between leaderboard timeframes
- **Refresh Rankings**: Shuffles and re-ranks players
- **Play Now**: Shows launching animation
- **Simulate Game**: Generates a score based on difficulty

### Hover Effects
- **Stat Cards**: Lift up with blue glow
- **Game Cards**: Lift up with enhanced glow and shine effect
- **Leaderboard Rows**: Highlight with slide effect
- **Navigation Links**: Glow with cyan text shadow
- **Buttons**: Scale and shadow enhancement

## Customization

### Colors
Edit the CSS variables in `styles.css`:
```css
:root {
    --primary: #667eea;
    --secondary: #764ba2;
    --accent: #f093fb;
    --success: #00d4ff;
    /* ... more colors ... */
}
```

### Player Data
Edit player data in `script.js`:
```javascript
const playerData = [
    { rank: 1, name: 'ShadowKnight', score: 125840, level: 87 },
    // Add more players...
];
```

### Difficulty Multipliers
Adjust score multipliers:
```javascript
const difficultyMultipliers = {
    easy: 1,
    medium: 1.5,
    hard: 2.5,
    insane: 4
};
```

## Browser Compatibility

- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support
- Mobile browsers: Full support with responsive design

## Performance Optimizations

- Efficient CSS animations using transforms
- RequestAnimationFrame for smooth counter animations
- Intersection Observer for scroll-triggered animations
- Backdrop filter blur for performance
- Minimal DOM manipulation

## Features Showcase

✅ Animated counters with easing  
✅ Interactive leaderboard with refresh  
✅ Hover animations on all interactive elements  
✅ Game cards with shine effects  
✅ Score simulation with difficulty multipliers  
✅ Player stats updates  
✅ Responsive design  
✅ Smooth scrolling  
✅ Modern glassmorphism UI  
✅ Easter egg interaction  

## Tips & Tricks

1. **Smooth Scrolling**: Click navigation links for smooth page scrolling
2. **Auto-Updates**: Leaderboard scores update every 3 seconds automatically
3. **Logo Click**: Click the logo 5 times for a fun color effect
4. **Stat Tracking**: Simulate games to see your stats update in real-time
5. **Mobile Friendly**: Fully optimized for mobile devices

---

**Created with ❤️ for gaming enthusiasts**  
GameVerse 2026 - Play, Compete, Conquer
