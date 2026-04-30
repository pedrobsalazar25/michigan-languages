import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const dir = "src/assets/michigan";
const files = (await readdir(dir)).filter((f) => /^gallery-\d+\.webp$/.test(f) && !/-sm\.webp$/.test(f)).sort();

// Sizes: 480w (mobile), 800w (tablet/2-col desktop), 1200w (large hero tile)
const widths = [480, 800, 1200];

for (const f of files) {
  const base = f.replace(".webp", "");
  const input = path.join(dir, f);
  for (const w of widths) {
    // AVIF (best compression)
    const avifOut = path.join(dir, `${base}-${w}.avif`);
    await sharp(input).resize({ width: w, withoutEnlargement: true }).avif({ quality: 50, effort: 4 }).toFile(avifOut);
    // WebP responsive variants (re-encode at each width, except 480 we already have as -sm)
    if (w !== 480) {
      const webpOut = path.join(dir, `${base}-${w}.webp`);
      await sharp(input).resize({ width: w, withoutEnlargement: true }).webp({ quality: 78 }).toFile(webpOut);
    }
  }
  console.log("done", base);
}
