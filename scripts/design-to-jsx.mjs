// Converts one design HTML file (OmJadePlan/handover/design/html) into
//   src/designs/<key>/<key>.css      page-scoped CSS (selectors under .pg-<key>, keyframes renamed)
//   src/designs/<key>/<Part>.tsx     one server component per top-level block
// Usage: node scripts/design-to-jsx.mjs <design.html> <key>
// Output is a starting point: forms, images and data are wired up by hand afterwards.
import fs from "node:fs";
import path from "node:path";
import { parse } from "parse5";
import postcss from "postcss";

const [, , srcFile, key] = process.argv;
if (!srcFile || !key) {
  console.error("usage: node scripts/design-to-jsx.mjs <design.html> <key>");
  process.exit(1);
}
const html = fs.readFileSync(srcFile, "utf8");
const outDir = path.join("src", "designs", key);
if (fs.existsSync(outDir) && !process.argv.includes("--force")) {
  console.error(`${outDir} exists and may hold hand edits. Pass --force to overwrite.`);
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });
const scope = `pg-${key}`;

/* ---------- fonts: literal families become the self-hosted font variables ---------- */
function fonts(s) {
  return s
    .replace(/(['"])Inter Tight\1\s*,\s*sans-serif/g, "var(--f-tight)")
    .replace(/(['"])JetBrains Mono\1\s*,\s*monospace/g, "var(--f-mono)")
    .replace(/(['"])Instrument Serif\1\s*,\s*(Georgia\s*,\s*)?serif/g, "var(--f-serif)")
    .replace(/(['"])?\bInter\b\1?\s*,\s*(system-ui\s*,\s*)?sans-serif/g, "var(--f-sans)");
}

/* ---------- links ---------- */
const ROUTES = {
  "01-home.html": "/",
  "02-about.html": "/about",
  "03-contact.html": "/contact",
  "04-link-in-bio.html": "/links",
  "05-portfolio.html": "/portfolio",
  "10-labs-home.html": "/labs",
  "11-labs-service-template.html": "/labs/services",
  "12-labs-industry-template.html": "/labs/industries",
  "13-labs-case-study-template.html": "/labs",
  "20-community.html": "/community",
  "21-free-library.html": "/free",
  "22-ai-news.html": "/news",
  "23-blog-home.html": "/blog",
  "24-blog-post-template.html": "/blog",
  "25-store.html": "/store",
};
function mapHref(h) {
  const m = h.match(/^([\w-]+\.html)(#.*)?$/);
  if (m && ROUTES[m[1]] !== undefined) return ROUTES[m[1]] + (m[2] || "");
  return h;
}
function mapSrc(s) {
  return s.replace(/^(\.\.\/)+assets\/images\//, "/images/").replace(/^(\.\.\/)+assets\/logos\//, "/logos/");
}

/* ---------- CSS ---------- */
const cssText = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
const root = postcss.parse(fonts(cssText));
const frames = new Set();
root.walkAtRules("keyframes", (r) => frames.add(r.params.trim()));
root.walkAtRules("keyframes", (r) => (r.params = `${key}-${r.params.trim()}`));
root.walkDecls(/^animation(-name)?$/, (d) => {
  d.value = d.value.replace(/[\w-]+/g, (w) => (frames.has(w) ? `${key}-${w}` : w));
});
root.walkRules((rule) => {
  if (rule.parent && rule.parent.type === "atrule" && /keyframes$/.test(rule.parent.name)) return;
  rule.selectors = rule.selectors.map((sel) => {
    sel = sel.trim();
    if (/^(html|body|:root)\b/.test(sel)) return sel.replace(/^(html\s+body|html|body|:root)/, `.${scope}`);
    if (sel === "*" || sel.startsWith("*")) return `.${scope} ${sel}`;
    return `.${scope} ${sel}`;
  });
});
fs.writeFileSync(path.join(outDir, `${key}.css`), `/* generated from ${path.basename(srcFile)} */\n` + root.toString());

/* ---------- HTML to JSX ---------- */
const VOID = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);
const NO_WS_PARENTS = new Set(["table", "thead", "tbody", "tfoot", "tr", "colgroup", "select", "svg", "g", "defs", "ul", "ol", "dl", "head", "html", "clipPath", "linearGradient", "radialGradient", "mask", "pattern", "symbol"]);
const ATTR = {
  class: "className", for: "htmlFor", tabindex: "tabIndex", readonly: "readOnly", maxlength: "maxLength",
  minlength: "minLength", autocomplete: "autoComplete", autofocus: "autoFocus", srcset: "srcSet",
  crossorigin: "crossOrigin", datetime: "dateTime", colspan: "colSpan", rowspan: "rowSpan",
  enctype: "encType", frameborder: "frameBorder", allowfullscreen: "allowFullScreen", inputmode: "inputMode",
  spellcheck: "spellCheck", "xlink:href": "xlinkHref", "xml:space": "xmlSpace", "xmlns:xlink": "xmlnsXlink",
  viewbox: "viewBox", preserveaspectratio: "preserveAspectRatio", gradientunits: "gradientUnits",
  gradienttransform: "gradientTransform", patternunits: "patternUnits", stddeviation: "stdDeviation",
  referrerpolicy: "referrerPolicy", fetchpriority: "fetchPriority", novalidate: "noValidate",
};
const BOOL = new Set(["open", "checked", "disabled", "required", "hidden", "defer", "async", "selected", "multiple", "autofocus", "readonly", "novalidate", "allowfullscreen", "playsinline", "muted", "loop", "autoplay", "controls"]);
const NUMERIC = new Set(["rows", "cols", "size", "span", "maxLength", "minLength", "tabIndex", "colSpan", "rowSpan", "start"]);
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

function styleObj(s) {
  const out = [];
  let buf = "", depth = 0, q = null;
  const parts = [];
  for (const ch of fonts(s)) {
    if (q) { if (ch === q) q = null; buf += ch; continue; }
    if (ch === "'" || ch === '"') { q = ch; buf += ch; continue; }
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (ch === ";" && depth === 0) { parts.push(buf); buf = ""; continue; }
    buf += ch;
  }
  parts.push(buf);
  for (const p of parts) {
    const i = p.indexOf(":");
    if (i < 0) continue;
    let prop = p.slice(0, i).trim();
    const val = p.slice(i + 1).trim();
    if (!prop || !val) continue;
    if (!prop.startsWith("--")) {
      prop = prop.startsWith("-ms-") ? camel(prop.slice(1)) : prop.startsWith("-") ? camel(prop.slice(1)).replace(/^./, (c) => c.toUpperCase()) : camel(prop);
    }
    out.push(`${JSON.stringify(prop).replace(/^"([A-Za-z]\w*)"$/, "$1")}: ${JSON.stringify(val)}`);
  }
  return `{{ ${out.join(", ")} }}`;
}

let usesLink = false;
let usesPic = false;
function attrs(node, inSvg) {
  const res = [];
  for (const a of node.attrs) {
    let name = a.prefix ? `${a.prefix}:${a.name}` : a.name;
    let val = a.value;
    if (/^on/.test(name)) continue;
    if (name === "style") { if (val.trim()) res.push(`style=${styleObj(val)}`); continue; }
    if (node.tagName === "a" && name === "href") val = mapHref(val);
    if ((node.tagName === "img" || node.tagName === "source" || node.tagName === "image") && (name === "src" || name === "href")) val = mapSrc(val);
    if (name === "value" && (node.tagName === "input" || node.tagName === "textarea")) name = "defaultValue";
    if (name === "checked" && node.tagName === "input") { res.push("defaultChecked"); continue; }
    let jsxName = ATTR[name] || name;
    if (!ATTR[name] && !/^(aria|data)-/.test(name) && name.includes("-")) jsxName = camel(name);
    if (!ATTR[name] && inSvg && name.includes(":")) jsxName = camel(name.replace(":", "-"));
    if (BOOL.has(name) && (val === "" || val === name)) {
      if (name === "selected") continue;
      res.push(jsxName);
      continue;
    }
    if (NUMERIC.has(jsxName) && /^-?\d+$/.test(val)) { res.push(`${jsxName}={${val}}`); continue; }
    res.push(`${jsxName}=${JSON.stringify(val)}`);
  }
  return res.length ? " " + res.join(" ") : "";
}

function text(t, parentTag, inSvg) {
  if (parentTag === "pre") return `{${JSON.stringify(t)}}`;
  const collapsed = t.replace(/\s+/g, " ");
  if (collapsed === " ") return NO_WS_PARENTS.has(parentTag) || inSvg ? "" : `{" "}`;
  if (/^\S/.test(collapsed) && /\S$/.test(collapsed) && !/[{}<>]/.test(collapsed)) return collapsed;
  return `{${JSON.stringify(collapsed)}}`;
}

function jsx(node, depth, parentTag, inSvg) {
  const pad = "  ".repeat(depth);
  if (node.nodeName === "#comment") return "";
  if (node.nodeName === "#text") {
    const t = text(node.value, parentTag, inSvg);
    return t ? pad + t + "\n" : "";
  }
  let tag = node.tagName;
  if (tag === "script" || tag === "style" || tag === "template") return "";
  const svg = inSvg || tag === "svg";
  if (svg) tag = SVG_TAGS[tag] || tag;
  const kids = node.childNodes || [];
  let open = tag;
  const href = node.attrs?.find((a) => a.name === "href")?.value;
  const isLink = tag === "a" && href && mapHref(href).startsWith("/") && !/\.(pdf|jpg|png|svg)$/.test(mapHref(href));
  if (isLink) { open = "Link"; usesLink = true; }
  const src = node.attrs?.find((a) => a.name === "src")?.value;
  if (tag === "img" && src && /^\/(images|logos)\/.+\.(jpe?g|png|webp)$/i.test(mapSrc(src))) {
    usesPic = true;
    const lazy = node.attrs.some((a) => a.name === "loading" && a.value === "lazy");
    const rest = attrs({ ...node, attrs: node.attrs.filter((a) => a.name !== "loading") }, false);
    return `${pad}<Pic${rest}${lazy ? ' loading="lazy"' : " preload"} />\n`;
  }
  const a = attrs(node, svg);
  if (VOID.has(tag) || kids.length === 0) return `${pad}<${open}${a} />\n`;
  let inner = "";
  for (const k of kids) inner += jsx(k, depth + 1, tag, svg);
  if (!inner.trim()) return `${pad}<${open}${a} />\n`;
  return `${pad}<${open}${a}>\n${inner}${pad}</${open}>\n`;
}
const SVG_TAGS = { clippath: "clipPath", lineargradient: "linearGradient", radialgradient: "radialGradient", textpath: "textPath", feGaussianBlur: "feGaussianBlur", foreignobject: "foreignObject" };

const doc = parse(html);
const htmlEl = doc.childNodes.find((n) => n.tagName === "html");
const bodyEl = htmlEl.childNodes.find((n) => n.tagName === "body");

// Large blocks become their own component files; the page keeps every wrapper.
const SPLIT_AT = 9000;
const size = (n) => (n.nodeName === "#text" ? n.value.length : (n.childNodes || []).reduce((t, c) => t + size(c), 200));
const used = new Map();
const files = [];
function partName(el) {
  const id = el.attrs.find((a) => a.name === "id")?.value;
  const cls = el.attrs.find((a) => a.name === "class")?.value?.split(/\s+/)[0];
  let base = (id || cls || el.tagName).replace(/[^a-zA-Z0-9]+(.)?/g, (_, c) => (c ? c.toUpperCase() : "")).replace(/^./, (c) => c.toUpperCase());
  if (/^\d/.test(base)) base = "S" + base;
  if (["Link", "Page", "Image"].includes(base)) base += "Part";
  const n = (used.get(base) || 0) + 1;
  used.set(base, n);
  return n > 1 ? `${base}${n}` : base;
}
// Render node; children that are big elements are emitted as separate files.
function render(node, depth, parentTag, inSvg, imports, isRoot) {
  if (!isRoot && node.tagName && !inSvg && node.tagName !== "svg" && size(node) > SPLIT_AT && node.tagName !== "a") {
    const saved = [usesLink, usesPic];
    const name = emitFile(node);
    [usesLink, usesPic] = saved;
    imports.add(name);
    return `${"  ".repeat(depth)}<${name} />\n`;
  }
  if (!node.tagName || inSvg || node.tagName === "svg" || !(node.childNodes || []).some((c) => c.tagName && size(c) > SPLIT_AT)) {
    return jsx(node, depth, parentTag, inSvg);
  }
  // element with big children: render own tag, recurse into children
  const pad = "  ".repeat(depth);
  const tag = node.tagName;
  const a = attrs(node, false);
  let inner = "";
  for (const k of node.childNodes) inner += render(k, depth + 1, tag, false, imports, false);
  return `${pad}<${tag}${a}>\n${inner}${pad}</${tag}>\n`;
}
function emitFile(el, forcedName) {
  const name = forcedName || partName(el);
  const imports = new Set();
  usesLink = false;
  usesPic = false;
  const body = render(el, 2, "div", false, imports, true);
  const imp = [...imports].map((n) => `import ${n} from "./${n}";`).join("\n");
  const head = (usesLink ? 'import Link from "next/link";\n' : "") + (usesPic ? 'import Pic from "@/components/Pic";\n' : "") + imp;
  files.push(name);
  fs.writeFileSync(path.join(outDir, `${name}.tsx`), `${head ? head + "\n\n" : ""}export default function ${name}() {\n  return (\n${body}  );\n}\n`);
  return name;
}
// Page root: the body's children inside a scope wrapper.
const fake = { nodeName: "div", tagName: "div", attrs: [{ name: "class", value: scope }], childNodes: bodyEl.childNodes };
emitFile(fake, "Page");
let page = fs.readFileSync(path.join(outDir, "Page.tsx"), "utf8");
page = `import "./${key}.css";\n` + page;
fs.writeFileSync(path.join(outDir, "Page.tsx"), page);
console.log(`${key}: ${files.length} files -> ${outDir}; keyframes: ${[...frames].join(", ")}`);
