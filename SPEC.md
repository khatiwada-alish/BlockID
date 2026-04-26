# BlockID — Decentralized e-KYC for Nepal

## Concept & Vision

BlockID is a zero-knowledge, blockchain-anchored identity verification system that brings decentralized, citizen-owned KYC to Nepal. The landing page embodies **trust through transparency** — communicating the gravity of national-scale identity infrastructure while radiating the optimism of technological sovereignty. It should feel like a government-grade portal that a Silicon Valley blockchain team built: authoritative yet approachable, technical yet human.

## Design Language

### Aesthetic Direction
Inspired by Bhutan's NDI program meets Solana's ecosystem — clean, governmental gravitas with crypto-native energy. Think: a Nordic digital ID portal designed by someone who loves Web3.

### Color Palette
- **Primary**: `#1E3A5F` (Deep Navy) — Trust, authority, government
- **Secondary**: `#00D4AA` (Solana Teal) — Innovation, blockchain energy
- **Accent**: `#FFD700` (Himalayan Gold) — Heritage, Nepal's flag accent
- **Background**: `#F8FAFC` (Snow White) — Clean, modern
- **Dark Background**: `#0F172A` (Midnight) — Hero sections, contrast
- **Text Primary**: `#1E293B`
- **Text Secondary**: `#64748B`

### Typography
- **Headings**: `Inter` (700, 600) — Modern, highly legible, government-grade
- **Body**: `Inter` (400, 500) — Consistent, professional
- **Monospace accents**: `JetBrains Mono` — Technical elements, hashes, code

### Spatial System
- Base unit: 4px
- Section padding: 96px vertical (desktop), 64px (mobile)
- Component spacing: 24px, 32px, 48px rhythm
- Max content width: 1200px

### Motion Philosophy
- **Reveal animations**: Elements fade-up on scroll (300ms ease-out, staggered 75ms)
- **Hover states**: Subtle scale (1.02) with shadow elevation, 200ms
- **Number counters**: Animated count-up for statistics
- **Flow diagram**: Sequential reveal showing the verification pipeline
- **Gradient animations**: Subtle shifting gradients on hero background

### Visual Assets
- Custom SVG icons for each feature
- Stylized Nepal map silhouette as decorative element
- Abstract blockchain network visualization (CSS/SVG)
- Solana logo integration
- Security/shield motifs throughout

## Layout & Structure

### Page Architecture
1. **Navigation Bar** — Fixed, glassmorphism on scroll, logo + nav links + CTA
2. **Hero Section** — Full viewport, animated background, bold headline, dual CTAs
3. **Problem Section** — Dark background, three pain points with icons
4. **Solution Section** — Light background, animated flow diagram
5. **Technology Stack** — Grid of tech cards with hover interactions
6. **How It Works** — Step-by-step vertical timeline with zk-SNARK visualization
7. **Impact Metrics** — Animated counters, three key statistics
8. **Future Roadmap** — Horizontal timeline of expansion plans
9. **CTA Section** — Bold call to action with gradient background
10. **Footer** — Links, Solana attribution, copyright

### Responsive Strategy
- Desktop: Full layouts, side-by-side content, animations
- Tablet: Adjusted grid (2 columns), maintained spacing
- Mobile: Single column, reduced animations, hamburger menu

## Features & Interactions

### Core Features
1. **Animated Hero** — Headline with typewriter effect, floating credential icons
2. **Problem Cards** — Hover to reveal detailed explanation
3. **Flow Diagram** — Interactive steps showing verification pipeline
4. **Tech Stack Grid** — Flip cards showing technology details
5. **Metric Counters** — Count-up animation when in viewport
6. **Smooth Navigation** — Anchor links with offset for fixed header

### Interaction Details
- **Nav links**: Smooth scroll to sections, active state highlighting
- **CTA buttons**: Scale + glow on hover, press effect on click
- **Cards**: Lift with shadow on hover, subtle border highlight
- **Timeline steps**: Sequential reveal on scroll
- **Mobile menu**: Slide-in from right with backdrop blur

### Edge Cases
- Reduced motion: Disable animations for `prefers-reduced-motion`
- Mobile: Stack all elements, touch-friendly tap targets (44px min)

## Component Inventory

### Navigation
- Logo (BlockID text mark with shield icon)
- Nav links: Features, Technology, How It Works, Impact
- CTA button: "Get Started" (filled)
- States: Default, scrolled (glassmorphism), mobile (hamburger)

### Hero Section
- Badge: "Built on Solana"
- H1: Main headline with gradient text accent
- Subheadline: Value proposition
- Dual CTAs: Primary (Learn More) + Secondary (Watch Demo)
- Floating elements: Credential, blockchain, security icons

### Problem Cards
- Icon (SVG)
- Title
- Description
- States: Default, hover (elevated)

### Solution Flow
- Step indicators with connecting lines
- Icon + title + description per step
- Animated arrows between steps

### Tech Cards
- Logo/icon
- Technology name
- Brief description
- States: Default, hover (flip to reveal details)

### Metric Card
- Large animated number
- Unit/label
- Description

### Footer
- Logo
- Link columns
- Social links
- Copyright

## Technical Approach

- **Framework**: React 18 + TypeScript
- **Styling**: Tailwind CSS with custom configuration
- **Animations**: CSS animations + Intersection Observer for scroll triggers
- **Icons**: Custom SVG components
- **Build**: Vite
- **No external dependencies** beyond React and Tailwind
