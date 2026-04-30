import sharp from "sharp";
import { readdir, unlink } from "node:fs/promises";
import path from "node:path";

const dir = "src/assets/michigan";
// Only the base files like gallery-01.webp, NOT gallery-01-320.webp etc.
const files = (await readdir(dir)).filter((f) => /^gallery-\d{2}\.webp$/.test(f)).sort();

// New breakpoints aligned to actual rendered widths:
//   - 320w: small phones, single-col tiles (~50vw of 360-414px viewport)
//   - 480w: large phones / 2-col half tiles
//   - 640w: tablet 2-col + the "col-span-2 row-span-2" hero tile on mobile/tablet
// Desktop 4-col tiles are ~280px @ 1280 viewport → 480w covers them at 1.7x DPR.
const widths = [320, 480, 640];

// Clean previous variants
for (const f of await readdir(dir)) {
  if (/^gallery-\d+-(sm|320|480|640|800|1200)\.(webp|avif)$/.test(f)) {
    await unlink(path.join(dir, f));
  }
}

for (const f of files) {
  const base = f.replace(".webp", "");
  const input = path.join(dir, f);
  for (const w of widths) {
    await sharp(input).resize({ width: w, withoutEnlargement: true })
      .avif({ quality: 50, effort: 4 })
      .toFile(path.join(dir, `${base}-${w}.avif`));
    await sharp(input).resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(path.join(dir, `${base}-${w}.webp`));
  }
  console.log("done", base);
}
