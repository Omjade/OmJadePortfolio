// Pixel difference between two screenshots of the same width. Writes a diff image and
// prints the share of changed pixels per 900 px band, so problem areas are easy to find.
// Usage: node scripts/img-diff.mjs <a.png> <b.png> <diff.png>
import sharp from "sharp";
const [, , a, b, out] = process.argv;
const [ia, ib] = await Promise.all([a, b].map((f) => sharp(f).ensureAlpha().raw().toBuffer({ resolveWithObject: true })));
const w = Math.min(ia.info.width, ib.info.width);
const h = Math.min(ia.info.height, ib.info.height);
console.log(`sizes: ${ia.info.width}x${ia.info.height} vs ${ib.info.width}x${ib.info.height}`);
const diff = Buffer.alloc(w * h * 4);
const band = 900, bands = [];
let total = 0;
for (let y = 0; y < h; y++) {
  for (let x = 0; x < w; x++) {
    const pa = (y * ia.info.width + x) * 4, pb = (y * ib.info.width + x) * 4, pd = (y * w + x) * 4;
    const d = Math.abs(ia.data[pa] - ib.data[pb]) + Math.abs(ia.data[pa + 1] - ib.data[pb + 1]) + Math.abs(ia.data[pa + 2] - ib.data[pb + 2]);
    const on = d > 60;
    if (on) { total++; bands[Math.floor(y / band)] = (bands[Math.floor(y / band)] || 0) + 1; }
    diff[pd] = on ? 255 : ia.data[pa] / 3; diff[pd + 1] = on ? 0 : ia.data[pa + 1] / 3; diff[pd + 2] = on ? 0 : ia.data[pa + 2] / 3; diff[pd + 3] = 255;
  }
}
await sharp(diff, { raw: { width: w, height: h, channels: 4 } }).png().toFile(out);
console.log(`changed: ${((100 * total) / (w * h)).toFixed(2)}%`);
console.log(bands.map((n, i) => `${i * band}-${(i + 1) * band}: ${(((n || 0) * 100) / (w * band)).toFixed(1)}%`).join("\n"));
