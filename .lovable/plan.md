# Mobile performance — round 3

Targeting the three findings from your PageSpeed report:

1. **Render-blocking 620 ms** → almost entirely the Google Fonts stylesheet in `src/index.css`.
2. **LCP request discovery / network dependency tree** → currently the hero `<img>` only mounts after React hydrates; the build-time `<link rel="preload">` helps, but we can do better by also rendering the hero `<img>` directly in `index.html` shell *or* (simpler) ensuring the preload uses `imagesrcset`/correct attributes and removing `react-helmet`'s late-injected duplicate preload.
3. **Image delivery 140 KiB** → likely the header logo + a couple of oversized gallery/about WebPs being served at full width on a 390 px viewport.

Cache lifetimes (634 KiB) are set by Lovable's static hosting headers and aren't something we can change from the codebase — noted, not actionable here.

## Changes

### 1. Remove render-blocking Google Fonts (biggest win, ~620 ms)

In `src/index.css`, delete the top `@import url('https://fonts.googleapis.com/...')` line. Replace with non-blocking loading in `index.html`:

```html
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link
  rel="preload" as="style"
  href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap"
  onload="this.rel='stylesheet'"
/>
<noscript><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap" /></noscript>
```

Also drop the `300` and `500` weights — they aren't used in the design and cost extra bytes.

### 2. Tighten LCP discovery

- Remove the duplicate `<link rel="preload">` that `Hero.tsx` injects via `react-helmet-async` (Helmet runs after hydration, so it's redundant — the build-time Vite plugin already inlines a hashed preload into `<head>` before any JS runs).
- Add `fetchpriority="high"` to the build-time preload tag (already present — verify) and add `imagesrcset`/`imagesizes` only if we add responsive variants (skip for now since asset is 60 KB).
- Inline above-the-fold critical CSS for the hero text container so the headline paints without waiting for the full Tailwind bundle. (Optional; only if LCP still varies.)

### 3. Image delivery (~140 KiB)

- **Header logo**: `logo-menu.webp` is currently rendered at `h-10 md:h-12` (40–48 px tall) but the source is much larger. Re-export it (or generate via `sharp` in a one-off script) at 192×96 max and replace the asset.
- **Gallery thumbs** (`Gallery.tsx`): on mobile the grid shows ~180 px wide tiles but we serve the full 1200 px+ source. Generate `-sm.webp` (480 w) variants and use `srcSet`/`sizes`:
  ```tsx
  <img
    src={imgFull} srcSet={`${imgSm} 480w, ${imgFull} 1200w`}
    sizes="(max-width: 768px) 50vw, 25vw"
    loading="lazy" decoding="async"
  />
  ```
- **About / Services / Allies** images: same treatment if any exceed their displayed width by >2×.

Use a one-off `sharp` script in `scripts/gen-responsive.mjs` (run once at build) to emit the `-sm` variants and commit them.

### 4. Minor polish

- Add `<meta http-equiv="x-dns-prefetch-control" content="on">` (cheap).
- Confirm `Hero.tsx` no longer needs `Helmet` import after removing the preload — drop the import to shave a tiny bit of JS.

## Files touched

- `src/index.css` — remove `@import` line
- `index.html` — async font loading + reduced weights
- `src/components/michigan/Hero.tsx` — drop Helmet preload + import
- `src/components/michigan/Header.tsx` — swap logo asset reference if regenerated
- `src/components/michigan/Gallery.tsx` (+ About/Services/Allies if needed) — `srcSet`/`sizes`
- `scripts/gen-responsive.mjs` (new) — sharp-based generator
- `src/assets/michigan/*-sm.webp` (new) — generated variants

## Expected impact

| Metric | Before | Expected after |
|---|---|---|
| Render-blocking | 620 ms | ~0 ms |
| LCP (mobile) | varies | consistent, ~200–400 ms earlier |
| Transfer size | — | −140 to −250 KiB on mobile |

After deploy, re-run PageSpeed mobile and share the new report — the next likely target would be the React/vendor JS bundle (split `react-helmet-async` out of the critical path, or replace with native `<title>`/meta updates).
