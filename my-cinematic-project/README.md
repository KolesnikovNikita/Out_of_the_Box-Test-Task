# Out of the Box Systems — Cinematic Experience

A cinematic, immersive web experience built with React, TypeScript, and modern web technologies. This project recreates the visual feel of the original "Out of the Box" site using creative alternatives to 3D animation.

## Live Demo

**Deployed:** https://out-of-the-box-test-task.vercel.app/

Or run locally with `npm run dev` and open http://localhost:5173

## Features

### Visual Effects
- **Video Background** — High-quality looping video with seamless crossfade transitions
- **WebGL Shaders** — Procedural noise, chromatic aberration, and distortion effects
- **Canvas Particles** — Floating, pulsing star-like particles
- **Film Grain** — Cinematic grain overlay at 24fps
- **CSS Effects** — Scanlines, vignette, and ambient glow

### Interactions
- **Smooth Scrolling** — Powered by Lenis for buttery-smooth scroll
- **GSAP Animations** — ScrollTrigger-based portal zoom effects
- **Parallax Sections** — Space-themed image sections with depth
- **Navigation Menu** — Slide-out menu with section links
- **Header Navigation** — Clickable logo returns to welcome screen
- **HeroSection Link** — "Out of the Box" menu item navigates to welcome page

### Technical Highlights
- React 19 + TypeScript
- Vite for fast development and builds
- @react-three/fiber for WebGL integration
- GSAP + ScrollTrigger for animations
- Lenis for smooth scrolling
- Fully responsive design

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── Header.tsx           # Fixed header with progress bar and clickable logo
│   ├── HeroSection.tsx      # Welcome screen with Enter button
│   ├── NavigationMenu.tsx   # Slide-out navigation with HeroSection link
│   ├── PortalSection.tsx    # Scroll-animated circular portal images
│   ├── OutroSection.tsx     # Final section
│   ├── VisualEffects.tsx    # CSS overlay effects (grain, scanlines)
│   ├── ImagePreloader.tsx   # Image preloading utility
│   ├── TunnelContext.tsx    # React context for tunnel state
│   ├── VideoBackground.tsx  # Seamless video loop component
│   ├── WebGLEffects.tsx     # Shader-based visual effects
│   └── CanvasEffects.tsx    # Particle system and film grain
├── App.tsx           # Main application with Lenis scroll
├── App.css           # Global styles
└── main.tsx          # Entry point
```

## Creative Solutions

Instead of replicating the original 3D animation, this project combines multiple techniques:

1. **Video Background** — Cinematic loop on the hero section
2. **WebGL Shaders** — Real-time procedural effects that respond to scroll
3. **Layered Effects** — Multiple overlays create depth and atmosphere
4. **Smooth Transitions** — GSAP-powered animations throughout

## Browser Support

- Chrome/Edge (recommended)
- Firefox
- Safari

## License

MIT
