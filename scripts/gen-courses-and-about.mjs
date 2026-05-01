import sharp from "sharp";
import path from "node:path";

const dir = "src/assets/michigan";

// 1) Courses
const courseFiles = ["curso-michigan-1.jpg", "curso-michigan-2.jpg", "curso-michigan-3.jpg"];
const courseWidths = [400, 640, 960];
for (const f of courseFiles) {
  const base = f.replace(".jpg", "");
  const input = path.join(dir, f);
  for (const w of courseWidths) {
    await sharp(input).resize({ width: w, withoutEnlargement: true })
      .avif({ quality: 50, effort: 4 })
      .toFile(path.join(dir, `${base}-${w}.avif`));
    await sharp(input).resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 76 })
      .toFile(path.join(dir, `${base}-${w}.webp`));
  }
  console.log("course done", base);
}

// 2) About (gallery-12 large display)
{
  const input = path.join(dir, "gallery-12.jpg");
  for (const w of [480, 720, 960]) {
    await sharp(input).resize({ width: w, withoutEnlargement: true })
      .avif({ quality: 52, effort: 4 })
      .toFile(path.join(dir, `gallery-12-about-${w}.avif`));
    await sharp(input).resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(dir, `gallery-12-about-${w}.webp`));
  }
  console.log("about done");
}

// 3) Logo
{
  const input = path.join(dir, "logo-menu.png");
  for (const w of [128, 256]) {
    await sharp(input).resize({ width: w, withoutEnlargement: true })
      .webp({ quality: 78 })
      .toFile(path.join(dir, `logo-menu-${w}.webp`));
  }
  console.log("logo done");
}
