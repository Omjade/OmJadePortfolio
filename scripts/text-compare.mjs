// Checks that every content line of the baseline text appears in the candidate text.
// Usage: node scripts/text-compare.mjs <baseline.txt> <candidate.txt> [minChars=20]
import fs from "node:fs";
const [, , a, b, min = "20"] = process.argv;
const norm = (s) => s.toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"').replace(/\s+/g, "");
const cand = norm(fs.readFileSync(b, "utf8"));
const lines = fs.readFileSync(a, "utf8").split(/\n+/).map((l) => l.trim()).filter((l) => l.length >= Number(min));
const missing = lines.filter((l) => !cand.includes(norm(l)));
console.log(`${lines.length - missing.length}/${lines.length} baseline lines found`);
for (const m of missing) console.log("MISSING: " + m);
process.exit(missing.length ? 1 : 0);
