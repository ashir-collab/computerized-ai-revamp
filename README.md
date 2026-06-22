# Computerized.ai — Premium 3D Single-Page Website

A premium, bright, AI-agency landing site built with Next.js 14 (App Router),
TypeScript, Tailwind, GSAP + ScrollTrigger, Framer Motion, Lenis, Three.js /
React Three Fiber, and SwiperJS.

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Architecture

```
src/
  app/
    layout.tsx           # fonts (Inter/Sora), metadata, Lenis provider
    page.tsx             # composes all sections inside <PageShell>
    opengraph-image.tsx  # dynamic OG image (edge runtime)
    globals.css          # theme tokens, glass/utility classes, keyframes
  components/
    layout/              # Navbar, Footer, Loader, PageShell
    sections/            # one file per page section (Hero…Contact)
    3d/                  # Globe, GlobeScene, Dumbbell, DumbbellScene (R3F)
    ui/                  # Button, Logo, Counter, ParticleNetwork
    providers/           # SmoothScroll (Lenis+GSAP), LoadingProvider
  hooks/                 # useActiveSection, useScrolled
  lib/                   # constants (all content), animations, scroll, 3D state
```

### Key mechanics
- **Loader → Hero**: `LoadingProvider` gates dismissal on the globe's first
  frame (`markGlobeReady`) with a 4.2s fallback; cinematic fade into the hero.
- **Globe scroll transition**: one fixed full-screen R3F canvas. The globe
  *mesh* moves/scales in 3D (driven by a ScrollTrigger over `#clients`), so the
  DOM never reflows. It enters → settles centered → drifts off with the section.
- **Services**: a pinned ScrollTrigger reveals 5 services sequentially.
- **Products**: a local R3F canvas with a procedural dumbbell whose Y-rotation
  and downward travel are tied to scroll progress.
- **Accessibility**: `prefers-reduced-motion` is respected globally via
  `MotionConfig reducedMotion="user"`, per-component guards, disabled Lenis, and
  CSS fallbacks. All R3F canvases are lazy-loaded (`next/dynamic`, `ssr:false`).

## Placeholders to replace before launch

All content lives in [`src/lib/constants.ts`](src/lib/constants.ts):

- **Client logos** — `CLIENTS` (Client 1–12) → real logos/SVGs.
- **Founder** — `FOUNDERS` name/title/bio; founder video src in
  [`FoundersSection.tsx`](src/components/sections/FoundersSection.tsx) (`VIDEO_SRC`).
- **Products** — `PRODUCTS`; future products (`chip`, `dna`) have placeholder
  3D-object slots ready for their own R3F components.
- **Testimonials** — `TESTIMONIALS` (6 placeholder reviews + avatar initials).
- **Socials / email** — `SOCIALS`, `SITE.email`.
- **Contact form** — `handleSubmit` in
  [`ContactSection.tsx`](src/components/sections/ContactSection.tsx) is a stub;
  wire it to your backend / form service.
- **Domain** — `SITE.url` for correct OG/metadata.
