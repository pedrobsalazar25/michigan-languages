## Mobile performance optimization plan

Goal: improve mobile LCP, TBT, and total bytes downloaded on first paint without changing the design.

### 1. Hero — fix LCP and reduce initial image bytes

`Hero.tsx` currently renders all 4 slide `<img>` tags at mount, so mobile downloads ~350 KB of WebP up front (only 1 is visible). Plus all 4 JPG fallbacks are imported.

Changes:
- Render only the **active slide** (and optionally pre-mount the next one) instead of all four. Other slides mount lazily after first interaction or after the autoplay timer reaches them.
- Add `<link rel="preload" as="image" type="image/webp" href={heroKidsW} fetchpriority="high">` injected via `Helmet` for the first slide so it starts downloading before React boots.
- Drop the `.jpg` imports from the bundle — keep WebP only (every modern mobile browser supports WebP; the few legacy fallbacks aren't worth the duplicate asset graph). Use a tiny inline 1px placeholder as `<img src>`.
- Replace 2 large blurred decorative blobs with a single static one on screens `< md` (they're GPU-expensive on low-end Android).

### 2. Code-split below-the-fold sections

`Index.tsx` eagerly imports `Gallery`, `Testimonials`, `Allies`, `FAQ`, `CTA`, `Method`, `Services`. On mobile these aren't visible for several seconds but inflate initial JS.

Changes:
- Convert `Gallery`, `Testimonials`, `Allies`, `FAQ`, `Method`, `Services` to `React.lazy()` with `<Suspense fallback={null}>`.
- Wrap each in an `IntersectionObserver`-gated mount (or simply `Suspense` — Vite will create separate chunks loaded on demand once React renders them).

### 3. Responsive images (`srcSet` + `sizes`)

Hero/gallery WebPs are served at full desktop resolution to phones. A 390 px-wide phone doesn't need a 1920 px image.

Changes:
- Generate 2 widths per hero/gallery image at build time (e.g. 768w and 1600w) using a small Node script that runs once and writes new files into `src/assets/michigan/`.
- Update `Hero.tsx` and `Gallery.tsx` `<source>` tags with `srcSet="img-768.webp 768w, img-1600.webp 1600w"` and appropriate `sizes`.
- Expected savings: 40–60% image bytes on mobile.

### 4. Preload + font hygiene

- Audit `index.html` and `index.css` for `@import` of Google Fonts. If present, switch to `<link rel="preconnect">` + `<link rel="preload" as="font" crossorigin>` for the one weight used above the fold; lazy-load the rest with `font-display: swap`.

### 5. Mobile-only CSS lightening

- In `Hero.tsx`, gate the second blur blob and the `backdrop-blur` glass effects behind `md:` breakpoints. Backdrop-blur is one of the most expensive CSS properties on mobile GPUs.
- Reduce the hero's `[clip-path:ellipse(...)]` decoration on small screens (cheap but adds paint area).

### 6. Defer non-critical work

- `BottomNav` mounts on every page — verify it doesn't bring heavy icons. (Quick check during implementation.)
- Move `useReveal` IntersectionObserver setup to `requestIdleCallback` so it doesn't compete with first paint.

### Out of scope (handled by separate plans)

- Prerendering / SSG (already in `.lovable/plan.md` step 3).
- Switching to a CDN-backed image transformer.

### Technical notes

- New build script: `scripts/resize-images.mjs` using `sharp`, run via `bun run resize:images` before commits when adding new assets. Add `sharp` as a devDependency.
- Suspense boundaries: one shared boundary per "below-the-fold group" to avoid layout jank.
- Preload tag for hero LCP must be in `index.html` (not Helmet) so it fires before JS — but the file path needs Vite's hashed output. Workaround: import the asset URL in `Hero.tsx` and inject the preload via `Helmet` on first render; that's still earlier than the `<img>` mount.

### Expected impact (rough, based on code review)

- Initial JS: ~30–40% smaller after code-splitting.
- Hero image bytes on mobile: ~250 KB → ~60 KB.
- LCP on mid-range Android: ~1.5–2.5s improvement.
- TBT: meaningful drop from removing eager mounts of Gallery/Testimonials.

After implementing, I'll suggest you re-run PageSpeed Insights to confirm the wins and identify any remaining items (likely third-party scripts or font-related).
