import sharp from "sharp";
import { readdir } from "node:fs/promises";
import path from "node:path";

const dir = "src/assets/michigan";
const files = await readdir(dir);

// Gallery: emit 480w -sm.webp variants
for (const f of files) {
  if (/^gallery-\d+\.webp$/.test(f)) {
    const out = path.join(dir, f.replace(".webp", "-sm.webp"));
    await sharp(path.join(dir, f)).resize({ width: 480, withoutEnlargement: true }).webp({ quality: 72 }).toFile(out);
    console.log("wrote", out);
  }
}

// Logo: shrink logo-menu.webp to a 192px-wide version
{
  const src = path.join(dir, "logo-menu.webp");
  const out = path.join(dir, "logo-menu-sm.webp");
  await sharp(src).resize({ width: 192, withoutEnlargement: true }).webp({ quality: 85 }).toFile(out);
  console.log("wrote", out);
}
