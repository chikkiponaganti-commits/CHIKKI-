# 🎨 3D Animated Scene

A beautiful interactive 3D animation created with **Three.js**. This project features rotating geometric shapes, dynamic particles, and animated gradients.

## Features

✨ **Rotating 3D Shapes**
- Spinning cube with magenta color
- Rotating torus with cyan color
- Animated icosahedron in yellow

🌟 **Particle System**
- 500 animated particles creating a dynamic effect
- Smooth particle motion and rotation

🎭 **Dynamic Lighting**
- Ambient lighting for base illumination
- Point lights with magenta and cyan colors
- Shadow effects on shapes

🌈 **Animated Gradient Background**
- Smoothly transitioning color gradients
- Shader-based background animation

## Files

- **index.html** - Main HTML file with scene setup and styling
- **animation.js** - Three.js scene logic and animation loop
- **README.md** - This documentation

## How to Use

1. Open `index.html` in a web browser
2. Watch the 3D animation play automatically
3. The animation will responsively adjust to your screen size

## Technologies Used

- [Three.js](https://threejs.org/) - JavaScript 3D library
- WebGL - For rendering
- GLSL Shaders - For background effects

## Browser Support

Works on all modern browsers that support WebGL:
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)

## Customization

You can customize the animation by modifying `animation.js`:

- **Change colors**: Modify the `color` parameter in material definitions
- **Adjust rotation speed**: Change the increment values (e.g., `+= 0.005`)
- **Modify particle count**: Change `particleCount` value
- **Adjust lighting**: Modify light intensity and position

## Performance

The animation is optimized for smooth performance on most devices. If experiencing lag:
- Reduce `particleCount` in animation.js
- Disable anti-aliasing by setting `antialias: false` in renderer setup

Enjoy the animation! 🚀
