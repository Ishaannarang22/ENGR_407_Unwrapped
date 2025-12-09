# ENGR 407 Unwrapped - Implementation Plan

## Overview
Build a Spotify Wrapped–style scrolling website with 7 full-screen slides, neon maximalist visuals, and smooth animations using Next.js + shadcn UI + Tailwind CSS + Framer Motion.

---

## Phase 1: Project Setup

### Step 1.1: Initialize Next.js Project
- Create Next.js 14 app with TypeScript
- Configure Tailwind CSS
- Initialize shadcn UI with the project

### Step 1.2: Install Dependencies
- `framer-motion` - for animations and scroll-triggered effects
- `@shadcn/ui` components: Card, Button, Badge
- Custom fonts (bold display fonts like Inter, Montserrat, or similar)

### Step 1.3: Configure Tailwind
- Add custom neon color palette:
  - Neon pink: `#FF10F0`
  - Electric blue: `#00D4FF`
  - Lime green: `#39FF14`
  - Neon orange: `#FF6B35`
  - Electric purple: `#BF40FF`
  - Hot yellow: `#FFFF00`
- Add custom animations in tailwind.config.js

---

## Phase 2: Core Layout & Components

### Step 2.1: Create Base Layout
- Full-screen viewport sections (`h-screen w-screen`)
- Smooth scroll behavior (`scroll-smooth`)
- Snap scrolling (`snap-y snap-mandatory`)

### Step 2.2: Build Reusable Components

#### `<SlideWrapper>`
- Full viewport container
- Scroll snap alignment
- Background layer for gradients/shapes
- Framer Motion viewport detection

#### `<AnimatedText>`
- Fade-in on scroll
- Optional slow zoom effect
- Staggered letter/word animations

#### `<FloatingShape>`
- Animated blobs/shapes
- Parallax motion on scroll
- Random drift animations

#### `<NeonBadge>`
- Glowing badge component
- Pulse animation
- Used for skills/stats

#### `<CountUpNumber>`
- Animated number counter
- Used for revenue ($0 → $1300)

#### `<ProgressBar>`
- Animated skill meter bars
- Neon gradient fills

---

## Phase 3: Background Systems

### Step 3.1: Create Background Components

#### Gradient Backgrounds
- CSS gradients with animation
- Multiple color stops
- Slow rotation/movement

#### Floating Elements Layer
- SVG shapes (blobs, triangles, circles)
- CSS/Framer Motion animations
- Random positioning and drift

#### Particle System (Slide 7)
- Canvas or CSS-based particles
- Soft glowing dots
- Slow movement

### Step 3.2: Slide-Specific Backgrounds
1. **Slide 1**: Explosive neon gradient, confetti, diagonal stripes
2. **Slide 2**: Wood texture + neon, floating tools
3. **Slide 3**: Fiery red/orange, flames, dollar signs
4. **Slide 4**: Blue/purple holographic, floating UI elements
5. **Slide 5**: Bubbly gradient, spinning badges
6. **Slide 6**: Diagonal stripes, lightning bolts, caffeine molecules
7. **Slide 7**: Dark neon, spotlight beam, particles

---

## Phase 4: Individual Slides

### Step 4.1: Slide 1 - Title Screen
- Giant centered text with slow zoom
- Rotating sparkles (CSS animation)
- Abstract drifting shapes
- Text: "Your ENGR 407 Unwrapped Is Here." + subtitle

### Step 4.2: Slide 2 - Tailgate Game
- Stats cards with flip animation on scroll
- Floating tool icons (hammer, nails, screws)
- Trophy with sparkle effect
- Wood texture overlay
- All stats + punchline text

### Step 4.3: Slide 3 - Crash & Burn
- Revenue counter animation (0 → 1300)
- Cartoon flames (CSS/SVG)
- Flying cash symbols
- Chaotic arrow animations
- All stats + punchline text

### Step 4.4: Slide 4 - Surge.Events
- Holographic UI fragments
- Glowing chart graphics
- Shimmer animation effects
- Dashboard-style layout
- All stats + punchline text

### Step 4.5: Slide 5 - Top Skills
- Skill meter bars with fill animation
- Neon badges for each skill
- Floating bubbles
- Pop art icons
- Skill list + punchline

### Step 4.6: Slide 6 - Vibe Check
- Lightning bolt animations
- Caffeine molecule SVGs
- Fast diagonal stripe motion
- Bold "Work Hard Play Hard" text
- Vibe text + punchline

### Step 4.7: Slide 7 - Final Slide
- Spotlight beam effect (radial gradient)
- Soft particle motion
- Dramatic minimal layout
- Closing statement + punchline

---

## Phase 5: Animations & Polish

### Step 5.1: Scroll Animations
- Framer Motion `useInView` for each slide
- Staggered element reveals
- Parallax backgrounds (slower scroll rate)

### Step 5.2: Micro-interactions
- Hover effects on cards
- Sparkle effects on key elements
- Smooth transitions between slides

### Step 5.3: Performance
- Optimize animations for 60fps
- Lazy load heavy elements
- Use CSS transforms over layout changes

---

## Phase 6: Final Touches

### Step 6.1: Typography
- Bold display fonts
- Text shadows/glows
- Responsive sizing

### Step 6.2: Mobile Responsiveness
- Touch-friendly scroll snap
- Scaled typography
- Adjusted animations for mobile

### Step 6.3: Optional Features
- Auto-scroll toggle button
- Progress indicator dots
- Sound effects (optional)

---

## File Structure
```
/app
  /page.tsx              # Main page with all slides
  /layout.tsx            # Root layout with fonts
  /globals.css           # Global styles + animations
/components
  /slides
    /Slide1Title.tsx
    /Slide2Tailgate.tsx
    /Slide3CrashBurn.tsx
    /Slide4Surge.tsx
    /Slide5Skills.tsx
    /Slide6Vibe.tsx
    /Slide7Final.tsx
  /ui
    /SlideWrapper.tsx
    /AnimatedText.tsx
    /FloatingShape.tsx
    /NeonBadge.tsx
    /CountUpNumber.tsx
    /ProgressBar.tsx
    /ParticleBackground.tsx
  /backgrounds
    /GradientBackground.tsx
    /FloatingElements.tsx
    /DiagonalStripes.tsx
/lib
  /utils.ts              # shadcn utils
```

---

## Color Palette Reference
| Name | Hex | Usage |
|------|-----|-------|
| Neon Pink | #FF10F0 | Primary accent |
| Electric Blue | #00D4FF | Tech/startup slides |
| Lime Green | #39FF14 | Success/wins |
| Neon Orange | #FF6B35 | Energy/fire |
| Electric Purple | #BF40FF | Holographic effects |
| Hot Yellow | #FFFF00 | Highlights |
| Deep Black | #0A0A0A | Dark backgrounds |

---

## Implementation Order
1. Project setup + shadcn init
2. Base layout + SlideWrapper
3. Slide 1 (Title) - establish patterns
4. Reusable components
5. Slides 2-6 in order
6. Slide 7 (Final)
7. Polish + animations
8. Mobile responsiveness
9. Final testing
