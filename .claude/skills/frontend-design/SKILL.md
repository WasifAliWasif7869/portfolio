---
name: frontend-design
description: Visual design and motion rules for this Astro portfolio — ambient background, depth, scroll reveals, hover states, carousel behaviour, and the performance and accessibility budget every visual change must respect. Use when changing styles, layout, animation, colours, components under src/components, or anything about how the site looks or feels ("make it feel alive", "too dark", "add animation", "polish the UI").
---

# Frontend design — portfolio

The site is a dark, technical portfolio. It should feel **alive but calm**: slow ambient motion, depth from light rather than from borders, and feedback on every interaction. Never flashy.

## Budget (non-negotiable)

- JavaScript stays under ~8 KB gzipped for the whole site (Motion via `motion/mini` + `inView` for reveals, one canvas for the background network). Never import the full `motion` `animate`. Prefer CSS: scroll-driven animations (`animation-timeline: view()`), `:hover`, `:focus-visible`, `@starting-style`.
- Animate only `transform` and `opacity`. No animated `filter: blur()` on large layers, no `backdrop-filter` on repeated cards.
- Ambient layers are `position: fixed`, `pointer-events: none`, `z-index: -1`, built from `radial-gradient`s — not blurred images.
- Every animation sits behind `@media (prefers-reduced-motion: no-preference)` or is disabled in a `reduce` block. Autoplay must stop under reduced motion.
- Scroll reveals must degrade to fully visible content when `animation-timeline` is unsupported (wrap in `@supports`).

## Palette

Tokens live in `src/styles/global.css` under `@theme`. Base is a blue-tinted near-black, never pure `#000`.

- `ink` page background, `panel` raised surfaces (semi-transparent so the aurora shows through), `line` hairlines.
- `accent` (teal) is the primary signal; `accent-2` (indigo) and `accent-3` (violet) only appear in gradients and glows.
- Text contrast: body text ≥ 4.5:1 on `ink` and `panel`; `muted` is for secondary text only.

## Depth and life

- Background: two or three slow-drifting colour fields (20–40 s loops) plus a dot grid masked to fade out below the fold.
- Surfaces: gradient hairline border (`.glow-card`) that brightens on hover; lift with `translate-y` of at most 4px.
- Headlines: one gradient word per hero, animated `background-position` at most.
- Status cues: a pulsing dot for availability; it must be decorative (`aria-hidden`) with the meaning in text.

## Interaction

- Every interactive element has a visible `:focus-visible` ring using `accent`.
- Hover effects must have a non-hover equivalent (focus) and never hide information.
- Carousels: auto-advance ~4.5 s, pause on hover, focus and touch (resume 6 s after touch ends), pause when off-screen or the tab is hidden, and always show a pause/play button (WCAG 2.2.2). Compute position from `scrollLeft / clientWidth`, never `offsetLeft`.

## Verify before reporting

1. `pnpm build` — 0 errors, 0 warnings.
2. Measure inline JS in `dist/index.html` (gzipped) and keep claims on the page truthful.
3. Look at it: screenshot desktop and mobile with Playwright, and test the carousel controls by clicking, not by reading code.
