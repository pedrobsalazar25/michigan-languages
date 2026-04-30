import sharp from "sharp";
import path from "node:path";

const dir = "src/assets/michigan";
const files = ["hero-kids.webp", "hero-adults.webp", "hero-online.webp", "hero-cert.webp"];
const widths = [640, 1024, 1376];

for (const f of files) {
  const base = f.replace(".webp", "");
  const input = path.join(dir, f);
  for (const w of widths) {
    await sharp(input).resize({ width: w, withoutEnlargement: true })
      .avif({ quality: 52, effort: 4 })
      .toFile(path.join(dir, `${base}-${w}.avif`));
    await sharp(input).resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(dir, `${base}-${w}.webp`));
  }
  console.log("done", base);
}
