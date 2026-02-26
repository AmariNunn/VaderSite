# Big Vader Artist Website

## Overview
Fully responsive, visually immersive alien-themed artist website for rapper Big Vader (BigVader333). Features neon slime green aesthetics, deep space dark mode (default) with light mode toggle, animated hero with canvas starfield/floating UFOs/radar rings, real Apple Music links, YouTube embeds, gallery with real album artwork, about section, contact form, and social media links.

## Tech Stack
- **Frontend**: React + Vite + TypeScript
- **Backend**: Express.js (dev), Netlify Functions (production)
- **Styling**: Tailwind CSS + shadcn/ui components
- **Animations**: Framer Motion + CSS keyframes + canvas-based effects
- **Fonts**: Orbitron (display), Space Grotesk (body)
- **Routing**: Wouter
- **State/Data**: TanStack React Query, react-hook-form + zod
- **Icons**: lucide-react, react-icons/si
- **Deployment**: Netlify (static files + serverless functions)

## Structure
```
client/src/
├── App.tsx                     # Root app with routing, providers
├── pages/home.tsx              # Home page with all sections + SlimeDivider + FloatingBackgroundElements
├── components/
│   ├── navbar.tsx              # Fixed nav with UFO theme toggle
│   ├── hero-section.tsx        # Canvas starfield, floating UFOs, radar rings, parallax
│   ├── music-section.tsx       # 4 releases with real Apple Music artwork + 3D tilt cards
│   ├── videos-section.tsx      # YouTube search embeds + 3D tilt cards
│   ├── gallery-section.tsx     # Real album artwork gallery with lightbox navigation
│   ├── about-section.tsx       # Bio + decode-flicker stats + real artwork photo
│   ├── contact-section.tsx     # Booking form + social links
│   ├── footer.tsx              # Footer with social links
│   ├── cursor-trail.tsx        # Canvas-based slime green particle cursor trail
│   └── theme-provider.tsx      # Dark/light theme context
├── index.css                   # Theme vars, glow effects, scan-lines, card effects, aurora bg
server/
├── routes.ts                   # POST /api/contact endpoint (Express, dev mode)
├── storage.ts                  # MemStorage for contact submissions
shared/
└── schema.ts                   # Zod validation schemas
netlify/
└── functions/
    └── contact.ts              # Netlify serverless function for contact form (production)
netlify.toml                    # Netlify build config, redirects, SPA routing
```

## Deployment (Netlify)
- **Build command**: `npm run build`
- **Publish directory**: `dist/public`
- **SPA routing**: `/*` → `/index.html` (200 redirect)
- **API proxy**: `/api/contact` → `/.netlify/functions/contact` (200 redirect)
- **Node version**: 20
- The Vite build outputs static frontend to `dist/public/`
- Contact form is handled by a Netlify serverless function with Zod validation

## Design System
- **Dark mode** (default): `#0a0015` bg, `#39FF14` neon slime green primary
- **Light mode**: Off-white bg, `#2ECC40` subdued green primary
- **Glows**: text-glow-green, box-glow-green CSS classes
- **Cards**: card-scan-line (green sweep on hover), 3D perspective tilt on mouse move
- **Background**: aurora-bg-light (subtle green aurora gradient animation)
- **Sections**: Animated slime drip dividers between sections

## Real Data
- **Apple Music Artist ID**: 1784972640
- **Releases**: Chromazon, Checkmate, Court Fines, A&A (real Apple Music artwork URLs)
- **Social**: @bigvader333 (Instagram, YouTube), Apple Music artist page

## Key Features
- Canvas starfield with parallax scroll in hero
- Floating UFO SVGs with wobble animation
- Radar ping rings expanding from hero center
- Slime green cursor trail (disabled on touch devices)
- Decode-flicker text animation on stats
- 3D card tilt on mouse hover across all cards
- Staggered section entrance animations via framer-motion
- Animated slime drip dividers (SVG with SMIL animations)
- Aurora gradient background across sections
- Lightbox gallery with prev/next navigation + keyboard support
- Contact form with Zod validation + API backend
