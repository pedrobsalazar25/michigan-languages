import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

/**
 * Injects a high-priority <link rel="preload"> for the LCP hero image into
 * index.html at build time. Uses the hashed asset URL emitted by Rollup so
 * the browser starts downloading the hero before parsing any JS — gives a
 * consistent LCP across devices and network speeds.
 */
function preloadHeroLcpPlugin(): Plugin {
  // Source asset path that should match the first hero slide imported in Hero.tsx.
  const SOURCE_PATH = path.resolve(__dirname, "src/assets/michigan/hero-kids.webp");
  let heroUrl: string | null = null;

  return {
    name: "preload-hero-lcp",
    apply: "build",
    enforce: "post",
    generateBundle(_options, bundle) {
      for (const file of Object.values(bundle)) {
        if (file.type === "asset" && typeof file.name === "string") {
          // Match the emitted asset whose original source equals our hero file.
          const original = (file as { originalFileNames?: string[]; originalFileName?: string });
          const originals = original.originalFileNames ?? (original.originalFileName ? [original.originalFileName] : []);
          if (originals.some((p) => path.resolve(p) === SOURCE_PATH)) {
            heroUrl = `/${file.fileName}`;
            break;
          }
        }
      }
    },
    transformIndexHtml(html) {
      if (!heroUrl) return html;
      const tag = `<link rel="preload" as="image" href="${heroUrl}" type="image/webp" fetchpriority="high">`;
      return html.replace("</head>", `    ${tag}\n  </head>`);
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
    preloadHeroLcpPlugin(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
