# portfolio.wasifali.net

Personal portfolio of Wasif Ali, a senior full-stack engineer. It's a static Astro site with a product reel, case studies for three projects, and an animated constellation background. It ships about 7 KB of JavaScript.

Live: [portfolio.wasifali.net](https://portfolio.wasifali.net)

## Stack

- [Astro 7](https://astro.build): static output, `astro:assets` for responsive AVIF/WebP images
- Tailwind CSS v4 via `@tailwindcss/vite`
- [Motion](https://motion.dev) (`motion/mini` and `inView`) for scroll reveals
- `@astrojs/sitemap`, JSON-LD (Person, ProfilePage, VideoObject, CreativeWork, BreadcrumbList), `llms.txt`
- [Remotion](https://www.remotion.dev) for the product reel (separate project in `reel/`)

## Getting started

Requires Node 22.23+ and pnpm.

```sh
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # astro check + astro build → dist/
pnpm preview    # serve dist/ locally
```

`pnpm build` fails on any type error or `astro check` warning.

## Project structure

```
src/
  components/
    Constellation.astro   canvas background: points that link up, follow the mouse and change tint on scroll
    Header.astro          sticky nav, scroll progress bar, active-section highlighting
    ProjectCard.astro     project summary card on the home page
    Reveal.astro          fade-in on scroll (Motion), off under reduced motion
    ScreenCarousel.astro  screenshot carousel with autoplay, pause, keyboard and dots
    ShowReel.astro        hero video with play/pause, seek bar and chapters
  data/
    site.ts               name, links, skills, experience
    projects.ts           case-study content and screenshots
  layouts/Base.astro      <head>, SEO meta, ambient background
  pages/
    index.astro           home
    projects/[slug].astro case-study pages
    404.astro
  styles/global.css       theme tokens and shared utilities
  assets/                 screenshots (2880×1800) and the reel poster
public/
  video/                  reel.webm (AV1) and reel.mp4 (H.264)
  og.png, robots.txt, llms.txt, favicon.svg
reel/                     Remotion source for the product reel
```

## Editing content

- **Profile, skills, experience:** `src/data/site.ts`
- **Projects:** `src/data/projects.ts`. Each project has a `slug` (its page is `/projects/<slug>`), copy and a `screens` list. Add screenshots to `src/assets/projects/<project>/` at 2880×1800. Astro builds the responsive sizes at build time.

## Product reel

The reel is built from real screen recordings with Remotion.

```sh
cd reel
npm install
npx remotion studio src/index.jsx          # preview and edit
npx remotion render src/index.jsx Reel2 out/reel.mp4
```

Then encode for the web and copy the files into `public/video/`:

```sh
ffmpeg -i out/reel.mp4 -c:v libx264 -crf 28 -preset slow -movflags +faststart -an ../public/video/reel.mp4
ffmpeg -i out/reel.mp4 -c:v libsvtav1 -preset 6 -crf 42 -an ../public/video/reel.webm
```

`reel/clips`, `reel/public/c2` and `reel/out` are git-ignored because they're large.

## Performance and accessibility

- Lighthouse scores 100 in Performance, Accessibility, Best Practices and SEO on every page, mobile and desktop.
- Images are served as AVIF/WebP with `srcset`/`sizes` that match the rendered width.
- The video uses `preload="none"`, plays only while on screen and pauses when the tab is hidden.
- `prefers-reduced-motion` turns off autoplay, scroll reveals and background motion.
- Every control works from the keyboard and shows a visible focus ring. Tap targets are at least 24×24 px.

## Deployment

The site is served from the Cloudflare R2 bucket `portfolio` at [portfolio.wasifali.net](https://portfolio.wasifali.net).

```sh
pnpm release
```

That one command:

1. Builds the site (`pnpm build`).
2. Uploads only the files that changed since the last release to R2, with the right content type and cache headers.
3. Clears the Cloudflare cache for `portfolio.wasifali.net` so visitors get the new version straight away.

Options: `pnpm release --skip-build` uploads the existing `dist/`, and `pnpm release --force` re-uploads every file.

### One-time setup

- Log Wrangler in to your Cloudflare account: `npx wrangler login`.
- Copy `.env.example` to `.env` and set `PORTFOLIO_CF_TOKEN` to an API token for the `wasifali.net` zone with the **Cache Purge** permission. Without it the upload still works, but the cache isn't cleared.

`.env` and `.deploy-manifest.json` (the record of what was uploaded) are git-ignored. Files deleted from the site stay in the bucket. Remove them in the R2 dashboard if needed.

### Caching

| Files | Browser | Cloudflare edge |
|---|---|---|
| `_astro/*` (hashed CSS, JS, images) | 1 year, immutable | 1 year |
| HTML pages | revalidates every visit | 30 days, cleared on each release |
| `video/*` | 7 days | 30 days, cleared on each release |
| Everything else (`og.png`, `robots.txt`, sitemap…) | 1 hour | 30 days, cleared on each release |

The edge TTL comes from a Cache Rule on the `wasifali.net` zone, and two URL Rewrite rules map `/` to `/index.html` and `/projects/x` to `/projects/x.html`, because R2 serves exact file names only.
