# Minecraft 2.0 - 3D Voxel Game

A modern 3D voxel-based game built with Three.js, featuring a futuristic design and smooth gameplay mechanics.

## 🎮 Features

### Core Gameplay
- **3D Voxel World**: Fully 3D environment with procedurally generated terrain
- **Block System**: 5 different block types (Grass, Stone, Wood, Sand, Water)
- **Real-time Building**: Place and destroy blocks in real-time
- **Physics**: Gravity and collision detection
- **Smooth Controls**: First-person camera with mouse look

### Modern UI/UX
- **Futuristic Design**: Neon green theme with glowing effects
- **Responsive Layout**: Works on desktop and mobile devices
- **Block Selector**: Visual block selection with emoji icons
- **Loading Screen**: Animated loading with progress bar
- **Crosshair**: Precision targeting system

### Technical Features
- **Three.js Rendering**: High-performance 3D graphics
- **Shadow Mapping**: Realistic shadows and lighting
- **Fog Effects**: Atmospheric depth perception
- **Pointer Lock**: Immersive mouse controls
- **Responsive Design**: Adapts to different screen sizes

## 🚀 How to Play

### Controls
- **WASD**: Move around the world
- **Mouse**: Look around (click to lock mouse)
- **Left Click**: Destroy blocks
- **Right Click**: Place blocks
- **Space**: Jump
- **1-5 Keys**: Select block type
- **ESC**: Unlock mouse

### Block Types
1. **🌱 Grass**: Default surface block
2. **🪨 Stone**: Underground material
3. **🪵 Wood**: Building material
4. **🏖️ Sand**: Beach material
5. **💧 Water**: Liquid block

### Getting Started
1. Open `index.html` in a modern web browser
2. Click anywhere to start the game
3. Use WASD to move and mouse to look around
4. Click on blocks to destroy them
5. Right-click to place new blocks
6. Use the block selector or number keys to choose block types

## 🛠️ Technical Details

### Technologies Used
- **Three.js**: 3D graphics library
- **WebGL**: Hardware-accelerated rendering
- **HTML5**: Modern web standards
- **CSS3**: Advanced styling and animations
- **JavaScript ES6+**: Modern JavaScript features

### Performance Features
- **Efficient Rendering**: Optimized for smooth 60fps gameplay
- **Memory Management**: Proper cleanup of 3D objects
- **LOD System**: Distance-based detail reduction
- **Shadow Optimization**: High-quality shadows with performance

### Browser Compatibility
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 🎯 Game Mechanics

### World Generation
- Procedural terrain using mathematical noise functions
- Varied elevation and block distribution
- Infinite world expansion capability

### Physics System
- Gravity affects player movement
- Collision detection prevents walking through blocks
- Jump mechanics with ground detection

### Block Interaction
- Raycasting for precise block selection
- Face-based block placement
- Real-time block updates

## 🔧 Customization

### Adding New Blocks
To add new block types, modify the `blockTypes` object in `game.js`:

```javascript
blockTypes: {
    newBlock: { color: 0xRRGGBB, texture: '🎮' }
}
```

### Modifying World Generation
Adjust the `generateWorld()` function to change terrain patterns, world size, or block distribution.

### UI Customization
Modify `styles.css` to change colors, fonts, and layout.

## 🚀 Running the Game

### Local Development
1. Clone or download the project files
2. Open `index.html` in a web browser
3. No server required - runs entirely in the browser

### Web Server (Optional)
For better performance, serve files through a local web server:
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx serve .

# Using PHP
php -S localhost:8000
```

## 🎨 Design Philosophy

This Minecraft 2.0 implementation focuses on:
- **Modern Aesthetics**: Futuristic UI with neon effects
- **Smooth Performance**: Optimized for 60fps gameplay
- **Intuitive Controls**: Easy-to-learn, hard-to-master
- **Extensibility**: Easy to add new features and blocks
- **Responsive Design**: Works across all devices

## 🔮 Future Enhancements

Potential features for future versions:
- Multiplayer support
- More block types and textures
- Inventory system
- Crafting mechanics
- Day/night cycle
- Weather effects
- Sound effects and music
- Mobile touch controls
- Save/load system

## 📝 License

This project is open source and available under the MIT License.

---

**Enjoy building in Minecraft 2.0!** 🎮✨