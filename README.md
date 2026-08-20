# GenLayer Kinetic Origami Loading Spinner

> **High-Performance Branded Motion UI Engine & Export Suite for GenLayer**  
> 100% Vector Geometry • Zero Dependencies • 60 FPS GPU Acceleration • Standalone Animated SVGs • React & CSS Components

---

## 💎 Motion Design & Choreography Concept

The **GenLayer Kinetic Origami Loading Spinner** is an original 5-stage choreographed motion cycle engineered around the 3-facet geometry of the GenLayer mark (Left Wing, Right Wing, and Central Nexus Diamond).

### 4.8s Seamless Motion Cycle Breakdown

| Stage | Timeline (%) | Kinetic Transform Dynamics | State Description |
| :--- | :--- | :--- | :--- |
| **01. Genesis Unfold** | `0% – 22%` | `rotateY(95deg) → -12deg`, `scale(0.35 → 1.06)` | Core blooms; wings unfold along isometric 3D Y-axis with cubic-bezier spring overshoot. |
| **02. Quantum Snap Lock** | `22% – 42%` | `rotateY(0deg)`, `scale(1.0)` | Wings snap into precise planar alignment; silhouette locks with micro-haptic settle. |
| **03. Consensus Resonance** | `42% – 68%` | `filter: drop-shadow(0 0 10px)` | Center core radiates luminous energy pulse; subtle antiphase luminance reflects state consensus. |
| **04. Orbital Levitation** | `68% – 85%` | `rotateX(8deg) rotateY(-10deg) translateY(-4px)` | Mark enters a weightless 3D perspective pitch and yaw. |
| **05. Phase Dissolve** | `85% – 100%` | `rotateY(95deg)`, `scale(0.35 → 0)` | Wings fold inversely inward; core spins to 0, resetting seamlessly to 0% for infinite loop. |

---

## 📦 Export Suite Directory Structure

```text
├── exports/
│   ├── svg/                                    # 100% Self-contained Animated SVGs (work in <img>)
│   │   ├── genlayer-spinner-black-on-white.svg # Solid #FFFFFF bg, black mark
│   │   ├── genlayer-spinner-white-on-black.svg # Solid #070707 bg, white mark
│   │   ├── genlayer-spinner-white-transparent.svg # Transparent bg, white mark (dark mode)
│   │   ├── genlayer-spinner-black-transparent.svg # Transparent bg, black mark (light mode)
│   │   ├── genlayer-spinner-cyan-glow.svg      # Deep tech navy bg with cyber cyan glow
│   │   ├── genlayer-spinner-emerald-consensus.svg # Forest cyber bg with electric emerald glow
│   │   ├── genlayer-spinner-violet-neon.svg    # Deep plum bg with neon violet glow
│   │   ├── genlayer-spinner-gold-energy.svg    # Obsidian bg with amber gold glow
│   │   └── genlayer-spinner-iridescent.svg     # Cosmic navy bg with multi-gradient holographic facets
│   └── css/                                    # Pure CSS & Component Modules
│       ├── genlayer-spinner.css                # Production CSS module with namespaced classes
│       ├── GenLayerSpinner.jsx                 # React / Next.js component with TypeScript JSDoc
│       └── genlayer-spinner.html               # Copy-paste HTML snippets
├── index.html                                  # Interactive Vercel Showcase & Motion Playground
├── spinnerdemo.html                            # Interactive Side-by-Side Dark/Light Prototype
├── vercel.json                                 # CORS & Static Caching Configuration
├── .gitignore                                  # Standard clean repository ignore rules
└── README.md                                   # Documentation
```

---

## 🚀 Quickstart Integration Guides

### 1. Standard HTML `<img>` (Zero JS/CSS required)

```html
<!-- Load directly into any page or markdown file -->
<img 
  src="/exports/svg/genlayer-spinner-cyan-glow.svg" 
  alt="Loading GenLayer..." 
  width="80" 
  height="75"
/>
```

### 2. React & Next.js

```tsx
import React from 'react';
import { GenLayerSpinner } from './exports/css/GenLayerSpinner';
import './exports/css/genlayer-spinner.css';

export function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#070707]">
      <GenLayerSpinner 
        size="lg"               // 'sm' | 'md' | 'lg' | 'xl' | or number (px)
        variant="cyan"          // 'white' | 'black' | 'cyan' | 'emerald' | 'violet' | 'gold' | 'iridescent'
        duration={4.8}          // seconds per loop
        wireframe={false}       // wireframe inspection mode
      />
    </div>
  );
}
```

### 3. Pure HTML + CSS Component

```html
<link rel="stylesheet" href="./exports/css/genlayer-spinner.css">

<div class="gl-spinner-container gl-spinner--lg gl-spinner--cyan" role="status" aria-label="Loading">
  <svg class="gl-spinner" viewBox="0 0 97.76 91.93" xmlns="http://www.w3.org/2000/svg">
    <!-- Left Wing -->
    <g class="gl-wing-left">
      <polygon points="44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35"/>
    </g>
    <!-- Right Wing -->
    <g class="gl-wing-right">
      <polygon points="53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35"/>
    </g>
    <!-- Central Diamond Nexus -->
    <g class="gl-nexus-core">
      <polygon points="48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92 48.64 43.78"/>
    </g>
  </svg>
</div>
```

---

## ⚡ Performance & Compatibility

- **Payload Size**: < 2.0 KB uncompressed per SVG.
- **Hardware Acceleration**: Uses GPU compositor properties (`transform3d`, `opacity`, `filter`, `transform-box: view-box`).
- **Dependencies**: 0 external runtime libraries.
- **Cross-Browser**: Chrome 88+, Safari 14+, Firefox 85+, Edge 88+, iOS Safari, Chrome Android.
- **Vercel Ready**: `vercel.json` pre-configured with open CORS headers (`Access-Control-Allow-Origin: *`) and immutable static caching.

---

## 📄 License

MIT License © 2026 GenLayer Motion Design Lab.
