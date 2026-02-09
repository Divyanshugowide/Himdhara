## Project Summary
DevNeer is a premium brand website for a Himalayan bottled water startup. It features cinematic hero sections, animated bottle showcases, scroll-based parallax effects, and a luxury minimal design aesthetic inspired by global water brands like Evian, Voss, and FIJI — rooted in Indian Himalayan authenticity.

## Tech Stack
- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Fonts:** Playfair Display (serif headings), Inter (sans-serif body)
- **Runtime:** Node.js / Bun

## Architecture
- `src/app/` — App Router pages (/, /source, /products, /purity, /sustainability, /business, /contact)
- `src/components/` — Shared components (navbar, footer, fade-in animation wrapper, bottle SVG)
- `src/app/globals.css` — Global styles, custom Tailwind theme tokens, animations
- All pages use `"use client"` for Framer Motion animations
- Premium color palette: himalaya (#1a2332), glacier (#c8e6f0), ice (#e8f4f8), stone (#6b7280), gold (#b8966c)

## User Preferences
- Premium, luxury brand aesthetic
- Minimal UI with lots of white space
- Cold blue and white tones with Himalayan mountain theme
- No clutter, no loud colors
- Serif font for headings, sans-serif for body

## Project Guidelines
- No comments in code unless requested
- Follow premium design patterns (glass-card effects, smooth transitions, hover micro-interactions)
- SVG-based bottle illustrations (no external 3D dependencies needed for now)
- Consistent section padding: py-24 or py-32

## Common Patterns
- `FadeIn` component wraps content for scroll-reveal animations
- Hero sections use parallax with `useScroll` + `useTransform`
- Page headers follow pattern: gradient bg + hero-gradient overlay + centered text
- Cards use `bg-mist` with `hover:bg-ice` transition
