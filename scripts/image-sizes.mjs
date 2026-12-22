// Records the pixel size of every image in public/images and public/logos,
// so <Pic> can reserve space (no layout jumps). Run after adding images: npm run images
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";
const out = {};
for (const dir of ["images", "images/industries", "logos", "videos/reels"]) {
  const abs = path.join("public", dir);
  if (!fs.existsSync(abs)) continue;
  for (const f of fs.readdirSync(abs).sort()) {
    if (!/\.(jpe?g|png|webp|avif)$/i.test(f)) continue;
    const m = await sharp(path.join(abs, f)).metadata();
    out[`/${dir}/${f}`] = { w: m.width, h: m.height };
  }
}
fs.writeFileSync("src/lib/image-sizes.json", JSON.stringify(out, null, 2) + "\n");
console.log(`${Object.keys(out).length} images recorded`);
