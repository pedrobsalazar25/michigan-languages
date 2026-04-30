#!/usr/bin/env node
/**
 * Generates -768.webp and -1600.webp variants for hero/gallery images
 * so we can serve appropriately sized assets per viewport via srcSet.
 *
 * Usage: node scripts/resize-images.mjs
 * Idempotent: skips files whose variants already exist and are newer.
 */
import { readdir, stat } from "node:fs/promises";
import { existsSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const DIR = path.resolve("src/assets/michigan");
// Match: hero-*.webp and gallery-*.webp originals (NOT the -768/-1600 variants).
const PATTERN = /^(hero-[a-z0-9-]+|gallery-\d+)\.webp$/i;
const WIDTHS = [768, 1600];

async function main() {
  const files = await readdir(DIR);
  const originals = files.filter((f) => PATTERN.test(f));
  let made = 0;
  let skipped = 0;

  for (const file of originals) {
    const src = path.join(DIR, file);
    const base = file.replace(/\.webp$/i, "");
    const meta = await sharp(src).metadata();
    const srcWidth = meta.width ?? Infinity;
    const srcMtime = (await stat(src)).mtimeMs;

    for (const w of WIDTHS) {
      const out = path.join(DIR, `${base}-${w}.webp`);
      // Don't upscale.
      if (w >= srcWidth) {
        skipped++;
        continue;
      }
      if (existsSync(out)) {
        const outMtime = (await stat(out)).mtimeMs;
        if (outMtime >= srcMtime) {
          skipped++;
          continue;
        }
      }
      await sharp(src)
        .resize({ width: w, withoutEnlargement: true })
        .webp({ quality: 78, effort: 5 })
        .toFile(out);
      made++;
      console.log(`✓ ${path.basename(out)}`);
    }
  }

  console.log(`\nDone. Created/updated: ${made}. Skipped: ${skipped}.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
