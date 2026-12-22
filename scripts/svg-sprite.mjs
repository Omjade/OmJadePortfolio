// Moves large inline SVG logos from design components into one cached sprite file
// (public/sprites/<name>.svg) and replaces each with <svg><use href="..."/></svg>.
// Smaller pages and less work for phones; the logos look the same.
// Usage: node scripts/svg-sprite.mjs <name> <file.tsx> [more.tsx...]
import fs from "node:fs";
import crypto from "node:crypto";

const [, , name, ...files] = process.argv;
if (!name || !files.length) { console.error("usage: node scripts/svg-sprite.mjs <name> <files...>"); process.exit(1); }
const out = `public/sprites/${name}.svg`;
const symbols = new Map();
if (fs.existsSync(out)) {
  for (const m of fs.readFileSync(out, "utf8").matchAll(/<symbol id="([^"]+)"[\s\S]*?<\/symbol>/g)) symbols.set(m[1], m[0]);
}
const kebab = (s) => s.replace(/[A-Z]/g, (c) => "-" + c.toLowerCase());
let replaced = 0;
for (const f of files) {
  let src = fs.readFileSync(f, "utf8");
  src = src.replace(/<svg([^>]*)>([\s\S]*?)<\/svg>/g, (whole, attrs, inner) => {
    if (inner.length < 300 || /[{}]/.test(inner) || /<use\b/.test(inner)) return whole; // small icons, dynamic or already done
    const vb = (attrs.match(/viewBox="([^"]+)"/) || [])[1];
    if (!vb) return whole;
    const xml = inner.replace(/\s([a-z]+[A-Z][A-Za-z]*)=/g, (_, a) => ` ${kebab(a)}=`).replace(/\s+/g, " ").trim();
    const id = "i" + crypto.createHash("sha1").update(vb + xml).digest("hex").slice(0, 8);
    symbols.set(id, `<symbol id="${id}" viewBox="${vb}">${xml}</symbol>`);
    replaced++;
    const keep = attrs.replace(/\s*viewBox="[^"]+"/, "");
    return `<svg${keep}><use href="/sprites/${name}.svg#${id}" /></svg>`;
  });
  fs.writeFileSync(f, src);
}
fs.mkdirSync("public/sprites", { recursive: true });
fs.writeFileSync(out, `<svg xmlns="http://www.w3.org/2000/svg">${[...symbols.values()].join("")}</svg>\n`);
console.log(`${replaced} inline SVGs replaced; ${symbols.size} symbols in ${out} (${fs.statSync(out).size} bytes)`);
