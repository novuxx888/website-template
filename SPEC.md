# Premium Modern SaaS Landing Page - Specification

## Project Overview
- **Project Name**: Nexus AI Landing Page
- **Type**: Premium React website template
- **Core Functionality**: Ultra-modern, award-winning style landing page for SaaS/AI startups with immersive animations and glassmorphism effects
- **Target Users**: Tech startups, AI companies, SaaS products

## UI/UX Specification

### Layout Structure
- **Navbar**: Fixed glassmorphism navbar with blur + transparency
- **Hero Section**: Full viewport height with animated gradient background
- **Features Section**: 3-column grid of animated cards
- **Footer**: Minimal modern footer

### Responsive Breakpoints
- Mobile: < 640px (single column)
- Tablet: 640px - 1024px (2 columns)
- Desktop: > 1024px (3 columns)

### Visual Design

#### Color Palette
- **Background Base**: #0a0a0f (deep space black)
- **Primary Gradient**: 
  - Start: #7c3aed (violet-600)
  - Mid: #2563eb (blue-600)
  - End: #06b6d4 (cyan-500)
- **Secondary Gradient**:
  - Start: #ec4899 (pink-500)
  - End: #f97316 (orange-500)
- **Glass Effect**: rgba(255, 255, 255, 0.05) with backdrop-blur-xl
- **Text Primary**: #ffffff
- **Text Secondary**: #94a3b8 (slate-400)
- **Card Background**: rgba(255, 255, 255, 0.03)
- **Border Glow**: rgba(124, 58, 237, 0.3)

#### Typography
- **Font Family**: "Geist", "Inter", system-ui, sans-serif
- **Hero Headline**: 72px (desktop), 40px (mobile), font-weight: 800, letter-spacing: -0.02em
- **Subheading**: 20px, font-weight: 400, color: slate-400
- **Section Titles**: 48px, font-weight: 700
- **Body Text**: 16px, line-height: 1.6

#### Spacing System
- **Section Padding**: 120px vertical (desktop), 80px (mobile)
- **Container Max Width**: 1280px
- **Card Padding**: 32px
- **Element Gaps**: 24px standard, 16px compact

#### Visual Effects
- **Glassmorphism**: backdrop-blur-xl, bg-white/5, border border-white/10
- **Glow Blobs**: Radial gradients with blur-3xl, animate floating
- **Card Hover**: scale(1.02), glow border, box-shadow with purple/cyan
- **Shadows**: Large soft shadows with color tinting
- **Gradients**: Animated mesh gradients in background

### Components

#### 1. Custom Cursor
- Circular cursor (32px)
- Smooth trailing animation (cubic-bezier transition)
- Scale on hover interactive elements
- Hidden on mobile

#### 2. Loading Screen
- Full viewport overlay
- Animated logo/icon
- Progress bar with gradient
- Fade out on complete

#### 3. Animated Gradient Background
- Multiple floating gradient orbs
- Slow continuous animation
- Subtle noise texture overlay

#### 4. Glassmorphism Navbar
- Fixed position, top: 0
- backdrop-blur-xl, bg-black/30
- Logo on left, nav links center, CTA right
- Mobile: hamburger menu with slide-in drawer

#### 5. Hero Section
- Headline with gradient text
- Animated typing or word swap
- Two CTAs: Primary (filled), Secondary (outline)
- Floating glow blobs behind
- Scroll indicator at bottom

#### 6. Feature Cards
- Icon with glow effect
- Title + description
- Hover: scale + border glow
- Staggered entrance animation

#### 7. Scroll Animations
- Elements fade in from bottom
- Parallax on background elements
- Progress indicator

### Animations

#### Transitions
- Default: cubic-bezier(0.4, 0, 0.2, 1), 300ms
- Smooth: cubic-bezier(0.4, 0, 0.2, 1), 500ms
- Spring: cubic-bezier(0.34, 1.56, 0.64, 1), 600ms

#### Entrance Animations
- Fade up: translateY(40px) → 0, opacity 0 → 1
- Stagger: 0.1s delay between elements
- Duration: 0.6s - 0.8s

#### Micro-interactions
- Button hover: scale(1.02), brightness increase
- Card hover: scale(1.02), border glow
- Link hover: underline animation
- Cursor: scale(1.5) on interactive elements

## Functionality Specification

### Core Features
1. **Smooth Scroll**: Lenis or custom smooth scroll implementation
2. **Page Transitions**: Animate presence between sections
3. **Scroll-triggered Animations**: Framer Motion useInView
4. **Custom Cursor**: React context for cursor state
5. **Loading State**: Initial load animation

### User Interactions
- Scroll to reveal sections
- Hover on cards for glow effect
- Click nav links for smooth scroll
- Mobile menu toggle
- CTA button clicks

### Edge Cases
- Reduced motion preference: disable animations
- Mobile: hide custom cursor
- Slow connection: loading state

## File Structure
```
/src
  /components
    /ui
      Button.jsx
      Card.jsx
      GlowBlob.jsx
    Navbar.jsx
    Hero.jsx
    Features.jsx
    Footer.jsx
    CustomCursor.jsx
    LoadingScreen.jsx
    ScrollReveal.jsx
  /hooks
    useSmoothScroll.js
    useCustomCursor.js
  /styles
    globals.css
  App.jsx
  main.jsx
index.html
tailwind.config.js
vite.config.js
```

## Acceptance Criteria
- [ ] Dark theme with animated gradient background visible
- [ ] Glassmorphism navbar stays fixed on scroll
- [ ] Smooth scrolling works throughout page
- [ ] Hero section has large headline, subheading, two CTAs
- [ ] Entrance animations play on load
- [ ] Floating glow blobs animate in background
- [ ] Scroll reveal triggers when sections come into view
- [ ] Feature cards have hover scale + glow
- [ ] Custom cursor visible on desktop with trailing animation
- [ ] Page transitions are smooth
- [ ] All micro-interactions work (buttons, cards, links)
- [ ] Fully responsive on mobile, tablet, desktop
- [ ] Loading animation shows on first visit
- [ ] No console errors, production ready
