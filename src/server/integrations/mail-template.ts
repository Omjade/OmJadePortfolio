// The look of every email the site sends. Tables and inline styles, because email apps ignore the rest.
// Everything a visitor typed is escaped, so a form can never put its own code in an email.
// Logos are drawn from the site's own header by scripts/email-logos.mjs; the name shows if an app hides pictures.
// Each brand has its own name, colours and sign-off, like its pages on the site.
export const brands = {
  om: { name: "Om Jade", logo: "omjade.", logoWidth: 85, dark: "#0E0E0E", accent: "#C8F542", paper: "#FFFFFF", box: "#F4F4F1", line: "#E3E3DD", soft: "#A9ABA6", foot: "Om Jade, AI and tech content creator", home: "" },
  labs: { name: "Jade AI Labs", logo: "jade ai labs.", logoWidth: 118, dark: "#07110E", accent: "#6FDCAE", paper: "#F7F4EC", box: "#FFFFFF", line: "#DDD7C8", soft: "#A8B7B0", foot: "Jade AI Labs, the AI automation agency by Om Jade", home: "/labs" },
  society: { name: "Modern AI Society", logo: "modern ai society.", logoWidth: 184, dark: "#0E0E0E", accent: "#C8F542", paper: "#F7F4EC", box: "#FFFFFF", line: "#DDD7C8", soft: "#A9ABA6", foot: "Modern AI Society, the AI community by Om Jade", home: "/community" },
} as const;
export type Brand = keyof typeof brands;
export const brandOf = (source: string, page: string): Brand => (source.startsWith("labs") || /^\/labs(\/|$)/.test(page) ? "labs" : /^\/community(\/|$)/.test(page) ? "society" : "om");

// A greeting that can't carry an advert: names that look like a link are left out.
const safeName = (name?: string | null) => (name && !/[/@<>]|www|\w\.\w{2,}/i.test(name) ? name.trim() : "");
export const hello = (name?: string | null) => (safeName(name) ? `Hi ${safeName(name)},` : "Hi,");
// The line shown on the page after a message is sent.
export const firstLine = (name?: string | null) => (safeName(name) ? `Thanks, ${safeName(name)}.` : "Thanks.");
// Opens Om's reply with the person's name in it and the right brand in the subject.
export const replyLink = (email: string, name: string | null | undefined, brand: Brand) =>
  `mailto:${email}?subject=${encodeURIComponent(brand === "labs" ? "Re: your request to Jade AI Labs" : "Re: your message")}&body=${encodeURIComponent(`${hello(name)}\r\n\r\n`)}`;

export type MailView = { brand: Brand; title: string; tag?: string; intro?: string; why?: string; rows?: [string, string][]; message?: string; button?: { label: string; url: string }; link?: { label: string; url: string } };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const lines = (s: string) => esc(s).replace(/\r?\n/g, "<br>");
const font = "font-family:Arial,Helvetica,sans-serif;";
const ourLink = /https:\/\/omjade\.com[\w\-./]*[\w/]/g;

// The brand's dark colour fills the whole email; the headline sits on it and the details on a light panel.
const shell = (brand: Brand, title: string, inner: string, o: { tag?: string; why?: string } = {}) => {
  const b = brands[brand];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title></head><body bgcolor="${b.dark}" style="margin:0;padding:0;background:${b.dark}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="${b.dark}" style="background:${b.dark}"><tr><td align="center" style="padding:32px 14px 40px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
<tr><td style="padding:0 7px;${font}font-size:22px;font-weight:bold;color:#F7F4EC"><a href="https://omjade.com${b.home}" style="color:#F7F4EC;text-decoration:none"><img src="https://omjade.com/email/${brand}.png" width="${b.logoWidth}" height="32" alt="${b.logo}" style="display:block;border:0;font-size:22px;font-weight:bold;color:#F7F4EC"></a></td></tr>
<tr><td style="padding:34px 10px 28px;${font}">${o.tag ? `<span style="display:inline-block;background:${b.accent};color:${b.dark};font-size:13px;font-weight:bold;padding:6px 14px;border-radius:999px;margin-bottom:16px">${esc(o.tag)}</span><br>` : ""}<h1 style="margin:0;font-size:34px;line-height:1.15;letter-spacing:-1px;color:#FFFFFF;word-break:break-word">${esc(title)}</h1></td></tr>
<tr><td bgcolor="${b.paper}" style="background:${b.paper};border-top:6px solid ${b.accent};border-radius:20px;padding:26px 26px 30px;${font}font-size:16px;line-height:1.6;color:#0E0E0E">${inner}</td></tr>
<tr><td style="padding:24px 10px 0;${font}font-size:13px;line-height:1.6;color:${b.soft}">${b.foot}<br><a href="https://omjade.com${b.home}" style="color:${b.accent}">omjade.com${b.home}</a>${o.why ? `<br>${esc(o.why)}` : ""}</td></tr>
</table></td></tr></table></body></html>`;
};

const paragraphs = (t: string) => t.split(/\n\n+/).map((p) => `<p style="margin:0 0 16px;word-break:break-word">${lines(p).replace(ourLink, (u) => `<a href="${u}" style="color:#0E0E0E;font-weight:bold">${u}</a>`)}</p>`).join("");

// Every answer in a table, then the message and a button. Empty answers are left out.
export function viewHtml(v: MailView): string {
  const b = brands[v.brand];
  const cell = `padding:12px 0;border-bottom:1px solid ${b.line};${font}vertical-align:top;`;
  const rows = (v.rows ?? []).filter(([, x]) => x).map(([k, x]) => `<tr><td width="34%" style="${cell}padding-right:12px;font-size:14px;color:#55575C">${esc(k)}</td><td style="${cell}font-size:15px;font-weight:bold;color:#0E0E0E;word-break:break-word">${lines(x)}</td></tr>`).join("");
  return shell(v.brand, v.title, [
    v.intro && paragraphs(v.intro),
    v.message && `<div style="background:${b.box};border:1px solid ${b.line};border-left:5px solid ${b.accent};border-radius:12px;padding:16px 18px;margin:0 0 14px;font-size:17px;word-break:break-word">${lines(v.message)}</div>`,
    rows && `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>`,
    v.button && `<p style="margin:${rows ? 26 : 10}px 0 0"><a href="${esc(v.button.url)}" style="display:inline-block;background:${b.dark};color:${b.accent};text-decoration:none;font-size:16px;font-weight:bold;padding:15px 28px;border-radius:999px">${esc(v.button.label)}</a></p>`,
    v.link && `<p style="margin:16px 0 0;font-size:14px"><a href="${esc(v.link.url)}" style="color:#0E0E0E">${esc(v.link.label)}</a></p>`,
  ].filter(Boolean).join("\n"), v);
}

// Alerts and the daily summary: the plain text in the same frame, with links to our own site made clickable.
export const textHtml = (title: string, text: string) => shell("om", title, paragraphs(text));
