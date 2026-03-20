# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- `npm run dev` — Start dev server (Next.js 16 + Turbopack)
- `npm run build` — Production build
- `npm run lint` — ESLint
- No test framework is configured

## Architecture

Single-page marketing site for ClearCraft, a digital strategy studio. Built with Next.js 16 App Router + Tailwind CSS v4.

### Page Assembly

`app/page.tsx` is the sole route. It imports and renders 13 section components in order:
Navbar → Hero → PlatformCaps → ServiceSprint → SelectedWork → LogoMarquee → Philosophy → Capabilities → Process → Pricing → CTASection → Footer

Each section is a self-contained component in `components/`. Most are Server Components. Two are client components:
- `HeroDashboard.tsx` — scroll-driven 3D flip animation with requestAnimationFrame
- `SelectedWork.tsx` — horizontal carousel with scroll/snap

### Layout Layers (layout.tsx)

The root layout renders three fixed overlay layers behind the page content:
1. **UnicornStudio background** — WebGL animated background loaded via external CDN script (`data-us-project` ID). Can be swapped or removed.
2. **Grid overlay** — Fixed 4-column border grid (purely decorative, pointer-events-none)
3. **Gradient blur** — Progressive backdrop-filter blur at the bottom of the viewport (7 stacked layers with CSS masks)

### Animation System (globals.css)

All animations are defined in `globals.css` as custom CSS classes, not Tailwind utilities:
- **Hero text**: `.text-hero-animated` / `.text-hero-animated-secondary` — combined slideUpKey + textShimmer + textPulse (merged to avoid animation property override conflicts)
- **Scroll-driven**: `.anim-blur-in`, `.anim-list-item`, `.anim-scale-reveal`, `.anim-reveal-img`, `.anim-stagger-grid` — use `animation-timeline: view()` (Chrome/Edge only, progressive enhancement)
- **Charts**: `.anim-bar`, `.anim-chart-bar-new` — grow from 0 to `var(--h)` height
- **Entry**: `.anim-hero`, `.anim-dashboard-entry`, `.clip-text-parent/.clip-text-child`
- **Interaction**: `.hover-elastic`, `.pricing-card`, `.rotate-mockup`, `.lift-card`

### Brand System

ClearCraft brand colors (from `ClearCraft_Brand_System_Guide.pdf`):
- Primary Navy: `#294270` — main accent, buttons, badges
- Deep Navy: `#1E396A` — headings on light backgrounds
- Midnight: `#07122F` — dark section backgrounds, navbar
- Steel Blue: `#455D8A` — secondary accents, muted text
- Soft Slate: `#E2E6EE` — borders, cards, dividers
- Off White: `#FDFDFD` — page background

Fonts: Inter (body), Plus Jakarta Sans (available), Space Grotesk (`.font-display` headings)

### Key Pattern: Scroll-Driven Hero Flip

The hero section uses a 250vh tall scroll track with a sticky inner container. `HeroDashboard.tsx` listens to scroll position and:
- Fades/blurs the title group as the user scrolls down
- Rotates the dashboard container on `rotateX` (0° → 180°)
- At 50% progress, swaps between State1 (Site Performance dashboard) and State2 (Brand Kit)
- Runs count-up number animations via requestAnimationFrame

@AGENTS.md
