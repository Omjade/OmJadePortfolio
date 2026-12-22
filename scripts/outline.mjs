// Prints the visible text of a design, block by block. Usage: node scripts/outline.mjs <design.html>
import fs from "node:fs"; import { parse } from "parse5";
const doc = parse(fs.readFileSync(process.argv[2], "utf8"));
const txt = (n) => n.nodeName === "#text" ? n.value : ["style", "script", "svg"].includes(n.tagName) ? "" : (n.childNodes || []).map(txt).join(" ");
const clean = (n) => txt(n).replace(/\s+/g, " ").trim();
(function walk(n) {
  if (n.tagName === "section" || n.tagName === "footer") { const id = n.attrs.find((a) => a.name === "id")?.value || n.attrs.find((a) => a.name === "class")?.value || ""; console.log(`\n## ${id}\n${clean(n)}`); return; }
  (n.childNodes || []).forEach(walk);
})(doc);
