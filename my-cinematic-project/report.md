# Zero Limits - Cinematic UI Experience

## Live Deployment

🔗 **[View Live Demo](#)** _(Update with actual deployment URL)_

---

## Project Overview

A cinematic, scroll-driven web experience inspired by Marvel-style visual storytelling. The project features smooth portal-zoom effects, atmospheric visual treatments, and responsive design.

---

## Technical Approach

### Core Technologies

- **React 19** - Modern UI framework with hooks
- **TypeScript** - Type safety and better developer experience
- **Vite** - Fast build tooling with HMR
- **GSAP + ScrollTrigger** - Professional-grade animations
- **Lenis** - Butter-smooth scroll experience

### Architecture Decisions

1. **Component Structure**

   - Modular components for each UI element (Hero, Header, Portal, Outro)
   - Separation of concerns: visual effects isolated in `VisualEffects.tsx`
   - Reusable navigation menu with section jumping

2. **Animation Strategy**

   - GSAP for all animations (reliable, performant, well-documented)
   - ScrollTrigger for scroll-driven animations with scrub
   - Lenis synchronized with GSAP ticker for smooth scrolling

3. **Performance Optimizations**

   - `will-change` CSS property for GPU acceleration
   - Image preloading hints
   - Code splitting (vendor/animation chunks)
   - Lazy initialization of Lenis after hero dismissal

4. **Visual Effects**
   - CSS-based scanlines overlay
   - Radial gradient vignette
   - SVG-based noise/grain texture with animation
   - Ambient glow effects

---

## Key Features

### Hero Section

- Animated "ZERO LIMITS" title with gradient text
- Floating particle background
- Smooth fade-out transition on enter

### Portal Zoom Effect

- Images scale from 10% to 1000% as user scrolls
- Circular mask that expands to full screen
- Title fade-out synced with scroll progress

### Navigation

- Top header with logo and scroll percentage
- Vertical progress indicator
- Full-screen navigation menu
- Section jumping functionality

### Visual Polish

- Film scanlines overlay
- Vignette darkening at edges
- Animated grain texture
- Ambient color glows

### Responsive Design

- Mobile-first CSS approach
- Fluid typography with `clamp()`
- Landscape orientation warning on mobile

---

## File Structure

```
src/
├── components/
│   ├── HeroSection.tsx      # Welcome screen
│   ├── Header.tsx           # Logo + progress indicator
│   ├── NavigationMenu.tsx   # Full-screen nav overlay
│   ├── PortalSection.tsx    # Zoom-through sections
│   ├── OutroSection.tsx     # Thank you/credits
│   ├── VisualEffects.tsx    # Scanlines, vignette, grain
│   └── ImagePreloader.tsx   # Performance utility
├── App.tsx                  # Main composition
├── App.css                  # Component styles
└── index.css                # Global styles + CSS vars
```

---

## Deployment Instructions

### Vercel (Recommended)

```bash
npm install -g vercel
vercel
```

### Netlify

```bash
npm run build
# Upload dist/ folder to Netlify
```

### GitHub Pages

1. Update `vite.config.ts`:

   ```ts
   base: "/your-repo-name/";
   ```

2. Build and deploy:
   ```bash
   npm run build
   # Push dist/ to gh-pages branch
   ```

---

## AI Tool Usage

This project was developed with assistance from AI coding tools:

- Architecture planning and component structure
- GSAP/Lenis integration patterns
- CSS visual effects implementation
- Performance optimization suggestions

---

## Future Enhancements

- [ ] WebGL shaders for advanced effects
- [ ] Video backgrounds as portal content
- [ ] Particles.js integration
- [ ] Sound design with Web Audio API
- [ ] Page transition animations

---

## Credits

- Images: Unsplash (space/cosmic photography)
- Fonts: Google Fonts (Montserrat, Inter)
- Animation: GSAP by GreenSock
- Smooth Scroll: Lenis by Studio Freight

---

© 2026 Zero Limits
