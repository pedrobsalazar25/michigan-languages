## Goal

Eliminate the four oversized-image warnings from PageSpeed by serving correctly sized responsive images (AVIF + WebP, multiple widths) instead of single oversized files.

## What's wrong today

| Image | Used at | Currently served | Waste |
|---|---|---|---|
| `curso-michigan-1.webp` | Courses cards + Cursos page + CursoDetalle hero | 1024×634 single file (~78 KB) | ~30 KB |
| `curso-michigan-3.webp` | Same as above | 1024×634 single file (~76 KB) | ~29 KB |
| `gallery-12.webp` (About section) | About.tsx, fixed 480/560 px tall | 768×1011 single file (~94 KB) | ~28 KB |
| `logo-menu-sm.webp` | Header, displayed at 40–48 px tall | 192 px wide WebP at quality 85 (~6 KB) | ~4 KB |

All currently use a single `<source srcSet={…webp}>` with no `srcset`/`sizes`, so the browser always downloads the largest version regardless of device.

Total estimated savings: **~91 KB** on every page load (mostly impacts mobile LCP/FCP).

## Plan

### 1. Generate responsive variants (build script)

Create `scripts/gen-courses-and-about.mjs` (mirrors the existing `gen-gallery-avif.mjs` pattern) that emits, from the original JPGs:

- **Courses** (`curso-michigan-1.jpg`, `-2.jpg`, `-3.jpg`):
  - Widths: `400`, `640`, `960` (covers card thumb ~400px, detail card ~640px, CursoDetalle hero ~960px)
  - Formats: `.avif` (q=50) + `.webp` (q=76)
  - Output: `curso-michigan-{1,2,3}-{400,640,960}.{avif,webp}`

- **About / gallery-12** (`gallery-12.jpg`):
  - Widths: `480`, `720`, `960` (max display is ~640×849 on desktop with 2× DPR ≈ 960w)
  - Formats: `.avif` + `.webp`
  - Output: `gallery-12-about-{480,720,960}.{avif,webp}`
  - Note: existing `gallery-12-{320,480,640}.*` are already produced by `gen-gallery-avif.mjs` for the Gallery section — leave those alone, this is a separate set tuned for the larger About display.

- **Logo** (`logo-menu.png`):
  - Re-encode `logo-menu-sm.webp` at width `128` and quality `78` (was 192/q85). Header displays at 160 CSS px max but logo is way smaller proportionally; 128 is enough at 1× and we already have a higher-res variant for 2× via re-export at width `256`.
  - Output: `logo-menu-128.webp`, `logo-menu-256.webp` (replace existing `logo-menu-sm.webp` consumer).

### 2. Wire variants into components

**`src/data/courses.ts`** — extend each entry with new fields and import the new files:
```ts
import c1a400 from "@/assets/michigan/curso-michigan-1-400.avif";
// ...etc for 400/640/960 in avif + webp, for files 1, 2, 3
```
Add per-course fields: `avif400/640/960`, `webp400/640/960`.

**`src/components/michigan/Courses.tsx`** (line ~60) — replace single `<source>` with two `<source>` (avif + webp), each with full `srcSet` + `sizes="(max-width: 768px) 100vw, 33vw"`.

**`src/pages/Cursos.tsx`** (line ~127) — same treatment, `sizes="(max-width: 1024px) 100vw, 40vw"`.

**`src/pages/CursoDetalle.tsx`**:
- Line ~97 (hero background): use 960w as primary, sizes `100vw`. Keep `fetchPriority="high"`.
- Line ~304 (related courses thumb): `sizes="(max-width: 640px) 100vw, 200px"`, use 400w.

**`src/components/michigan/About.tsx`** (line ~52) — switch to new `gallery-12-about-*` variants:
```tsx
<picture>
  <source type="image/avif" srcSet="…480w, …720w, …960w" sizes="(max-width: 1024px) 100vw, 50vw" />
  <source type="image/webp" srcSet="…480w, …720w, …960w" sizes="…" />
  <img src={…jpg} … width={960} height={1011} loading="lazy" decoding="async" />
</picture>
```

**`src/components/michigan/Header.tsx`** (line ~46) — use `srcSet` for 1×/2× DPR:
```tsx
<source type="image/webp" srcSet="…logo-menu-128.webp 1x, …logo-menu-256.webp 2x" />
```

### 3. Run the script and commit generated assets

Run `node scripts/gen-courses-and-about.mjs` once; the output `.avif`/`.webp` files get checked in alongside originals (same as existing gallery variants).

## Out of scope

- No changes to Hero (already responsive).
- No changes to Gallery tiles (already responsive).
- Caching headers (`Cache TTL: None`) — controlled by Lovable's hosting layer, not the codebase.

## Expected impact

- ~60 KB saved on Courses-rendering pages (Index + /cursos)
- ~28 KB saved everywhere About section renders (Index)
- ~3 KB saved on every page (logo)
- Removes all four "Properly size images" findings for these URLs
