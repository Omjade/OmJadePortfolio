// Lays a tall screenshot out in side-by-side columns for quick review.
// Usage: node scripts/sheet.mjs <in.png> <out.png> [colHeight=1800] [fromY=0] [toY=end] [scale=0.5]
import sharp from "sharp";
const [, , input, out, colH = "1800", from = "0", to, scale = "0.5"] = process.argv;
const img = sharp(input);
const { width, height } = await img.metadata();
const y0 = Number(from), y1 = Math.min(Number(to || height), height), ch = Number(colH), sc = Number(scale);
const cols = [];
for (let y = y0; y < y1; y += ch) cols.push({ top: y, h: Math.min(ch, y1 - y) });
const cw = Math.round(width * sc), chs = Math.round(ch * sc), gap = 12;
const parts = await Promise.all(cols.map((c) => sharp(input).extract({ left: 0, top: c.top, width, height: c.h }).resize(cw).toBuffer()));
const hs = await Promise.all(parts.map(async (p) => (await sharp(p).metadata()).height));
await sharp({ create: { width: cols.length * (cw + gap), height: Math.max(chs, ...hs), channels: 3, background: "#ff00ff" } })
  .composite(parts.map((p, i) => ({ input: p, left: i * (cw + gap), top: 0 })))
  .png()
  .toFile(out);
console.log(`${cols.length} columns, ${height}px tall source`);
