# Self-host Plus Jakarta Sans

Eliminate the third-party request to `fonts.googleapis.com` / `fonts.gstatic.com` (~750 ms in your PageSpeed report) by serving the font from your own origin.

## Already done
- Downloaded variable woff2 files to `public/fonts/`:
  - `jakarta-latin.woff2` (27 KB) — covers all Spanish copy
  - `jakarta-latin-ext.woff2` (22 KB) — covers accented chars beyond basic latin
- Plus Jakarta Sans is a **variable font**, so a single file per subset covers all 4 weights (400/600/700/800). Total: **49 KB** for the entire family.

## Changes to apply

### 1. `src/index.css` (top of file)
Replace the placeholder comment with two `@font-face` declarations that point at the local woff2 files, with `font-display: swap` and proper `unicode-range` for each subset.

### 2. `index.html`
- Remove the `preconnect` to `fonts.googleapis.com` / `fonts.gstatic.com`
- Remove the `<link rel="preload" as="style" href="...googleapis...">` and its `<noscript>` fallback
- Add `<link rel="preload" as="font" type="font/woff2" href="/fonts/jakarta-latin.woff2" crossorigin>` so the latin subset (used by 100% of the Spanish copy) starts downloading in parallel with JS/CSS

## Expected impact
- **−750 ms** third-party request eliminated entirely (no DNS, no TLS to Google)
- Lighthouse "Render blocking requests" should drop the Google Fonts row
- Font is served with the same cache headers as your other assets (eventually long-lived once Lovable hosting fixes that)
- Visual output unchanged — same font family, same weights, same swap behavior

No risk: if the woff2 fails to load, the system fallback (Tailwind's `font-sans` stack) renders correctly.
