## SEO improvement plan

Your foundations are solid (meta tags, OG, JSON-LD, sitemap, robots). The biggest remaining wins are: (1) making content visible to Google without JavaScript, (2) fixing image SEO and accessibility, (3) richer local + breadcrumb schema, and (4) Core Web Vitals.

### 1. Pre-rendered HTML for crawlers (highest impact)

Right now this is a Vite SPA — Google sees an empty `<div id="root">` on first crawl. Titles/descriptions for `/cursos` and `/cursos/:slug` are injected client-side via `useEffect`, so they often aren't picked up.

- Add `vite-react-ssg` or `vite-plugin-prerender` to statically pre-render `/`, `/cursos`, and each `/cursos/:slug` at build time.
- Output real HTML files with the correct `<title>`, `<meta description>`, canonical, OG tags, and JSON-LD baked in per route.

### 2. Image SEO + accessibility

- Replace empty `alt=""` with descriptive Spanish alt text in `Gallery.tsx`, `Services.tsx`, `Hero.tsx` (e.g. "Estudiantes de inglés en clase presencial en Maturín").
- Add `width` / `height` attributes to all `<img>` to prevent layout shift (CLS).
- Convert hero/gallery JPGs to WebP (or AVIF) — typically 40–60% smaller.
- Add `fetchpriority="high"` to the active hero image and `loading="eager"` to it; keep `loading="lazy"` on the rest.

### 3. Richer structured data

- Add a `LocalBusiness` (subtype `EducationalOrganization`) JSON-LD with `geo` coordinates, `openingHoursSpecification`, `priceRange`, and `aggregateRating` if you have testimonials → unlocks Google Business-style rich results.
- Add `BreadcrumbList` JSON-LD on `/cursos` and `/cursos/:slug`.
- Add a visible breadcrumb UI on course pages (Inicio → Cursos → Level 1).
- Add `Review` schema items inside the existing testimonials section.

### 4. Per-page metadata management

- Install `react-helmet-async` and replace the manual `useEffect` meta-injection in `Index.tsx` and `CursoDetalle.tsx`. Cleaner, plays nicely with prerender, and lets us set per-route OG images.
- Generate a unique OG image per course (or reuse `course.img`) so social shares look tailored.

### 5. Content & internal linking

- Add a short intro paragraph (~80 words) above the FAQ targeting "academia de inglés en Maturín" / "cursos de inglés online Venezuela" naturally.
- On each course detail page, add a "Cursos relacionados" block linking to the other two — strengthens internal link graph (data already in `others` variable, just needs UI).
- Footer: add links to `/cursos` and to each course slug so every page links to them.
- Add an `H1` audit pass: ensure every page has exactly one `<h1>` (CursoDetalle and Cursos should each have one; check no duplicates on Index).

### 6. Performance (Core Web Vitals)

- Preload the hero font and the first hero image in `index.html`.
- Code-split heavy below-the-fold sections (`Gallery`, `Testimonials`) with `React.lazy` so initial JS is smaller.
- Add `<link rel="preconnect">` for `wa.me` and any other third-party origins used.

### 7. Sitemap cleanup

- Remove the `#anchor` URLs from `public/sitemap.xml` — Google ignores fragments and they dilute the sitemap. Keep only real routes: `/`, `/cursos`, `/cursos/level-1`, `/cursos/avanzado-i`, `/cursos/avanzado-ii`.
- Add `<lastmod>` to all entries.

### 8. Nice-to-haves

- Add `hreflang="es-VE"` and `<html lang="es-VE">` (currently `es`).
- Submit the sitemap in Google Search Console + verify the domain.
- Add a simple `/blog` route later — articles like "¿Cuánto se tarda en aprender inglés?" capture long-tail traffic.

### Suggested execution order

1. Image alts + dimensions + WebP (quick win, accessibility + CWV).
2. `react-helmet-async` + LocalBusiness/Breadcrumb schema + sitemap cleanup.
3. Prerendering setup (biggest SEO impact, larger change).
4. Performance polish (lazy-load, preload, code-split).
5. Content/internal linking pass.

Want me to start with steps 1–2 (safe, fast wins) and tackle prerendering as a second pass?
