import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

/**
 * Build-time injection of LCP hints into <head>:
 *
 *  1. Responsive <link rel="preload" imagesrcset> for the hero LCP image
 *     (AVIF, 640/1024/1376w) so the browser starts the optimal size before JS.
 *  2. Low-priority <link rel="prefetch"> for the first two gallery AVIF tiles
 *     (320w + 640w) so they're warm in cache by the time the user scrolls down.
 *
 * Uses hashed asset URLs from the Rollup bundle so cache-busting still works.
 */
function preloadLcpAndPrefetchPlugin(): Plugin {
  const HERO_BASE = "src/assets/michigan/hero-kids";
  // First two gallery tiles in render order; only mobile widths are prefetched.
  const GALLERY_PREFETCH = [
    "src/assets/michigan/gallery-01-480.avif", // first tile is "wide" → uses 480w on mobile
    "src/assets/michigan/gallery-02-320.avif",
  ];

  // Map <abs source path> → <hashed output url>
  const resolved: Record<string, string> = {};

  const heroVariants = [
    { abs: path.resolve(__dirname, `${HERO_BASE}-640.avif`), w: 640 },
    { abs: path.resolve(__dirname, `${HERO_BASE}-1024.avif`), w: 1024 },
    { abs: path.resolve(__dirname, `${HERO_BASE}-1376.avif`), w: 1376 },
  ];
  const heroFallback = path.resolve(__dirname, `${HERO_BASE}-1024.webp`);
  const galleryAbs = GALLERY_PREFETCH.map((p) => path.resolve(__dirname, p));

  return {
    name: "preload-lcp-and-prefetch",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type !== "asset" || typeof file.name !== "string") continue;
        const o = file as { originalFileNames?: string[]; originalFileName?: string };
        const originals = o.originalFileNames ?? (o.originalFileName ? [o.originalFileName] : []);
        for (const orig of originals) {
          const abs = path.resolve(orig);
          if (
            heroVariants.some((v) => v.abs === abs) ||
            abs === heroFallback ||
            galleryAbs.includes(abs)
          ) {
            resolved[abs] = `/${file.fileName}`;
          }
        }
      }
    },
    transformIndexHtml(html) {
      const tags: string[] = [];

      // 1) Responsive hero preload
      const heroSrcset = heroVariants
        .map((v) => (resolved[v.abs] ? `${resolved[v.abs]} ${v.w}w` : ""))
        .filter(Boolean)
        .join(", ");
      const heroHref = resolved[heroVariants[1].abs] ?? resolved[heroVariants[0].abs]; // 1024 preferred href
      if (heroSrcset && heroHref) {
        tags.push(
          `<link rel="preload" as="image" type="image/avif" ` +
            `href="${heroHref}" imagesrcset="${heroSrcset}" imagesizes="100vw" fetchpriority="high">`
        );
      }

      // 2) Low-priority prefetch for first two gallery tiles (mobile sizes)
      for (const abs of galleryAbs) {
        const url = resolved[abs];
        if (url) {
          tags.push(
            `<link rel="prefetch" as="image" type="image/avif" href="${url}" fetchpriority="low">`
          );
        }
      }

      if (!tags.length) return html;
      return html.replace("</head>", `    ${tags.join("\n    ")}\n  </head>`);
    },
  };
}

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    preloadLcpAndPrefetchPlugin(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
