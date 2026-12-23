// The look of every email the site sends. Tables and inline styles, because email apps ignore the rest.
// Everything a visitor typed is escaped, so a form can never put its own code in an email.
// Each brand has its own name, colours and sign-off, like its pages on the site.
export const brands = {
  om: { name: "Om Jade", logo: "omjade", dark: "#0E0E0E", accent: "#C8F542", paper: "#F1F1EC", foot: "Om Jade, AI and tech content creator" },
  labs: { name: "Jade AI Labs", logo: "Jade AI Labs", dark: "#07110E", accent: "#6FDCAE", paper: "#EFEBE1", foot: "Jade AI Labs, the AI automation agency by Om Jade" },
  society: { name: "Modern AI Society", logo: "Modern AI Society", dark: "#0E0E0E", accent: "#C8F542", paper: "#EFEBE1", foot: "Modern AI Society, the AI community by Om Jade" },
} as const;
export type Brand = keyof typeof brands;
export const brandOf = (source: string, page: string): Brand => (source.startsWith("labs") || /^\/labs(\/|$)/.test(page) ? "labs" : /^\/community(\/|$)/.test(page) ? "society" : "om");

// A greeting that can't carry an advert: names that look like a link are left out.
export const hello = (name?: string | null) => (name && !/[/@<>]|www|\w\.\w/i.test(name) ? `Hi ${name.trim()},` : "Hi,");

export type MailView = { brand: Brand; title: string; intro?: string; why?: string; rows?: [string, string][]; message?: string; button?: { label: string; url: string }; link?: { label: string; url: string } };

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const lines = (s: string) => esc(s).replace(/\r?\n/g, "<br>");
const font = "font-family:Arial,Helvetica,sans-serif;";
const ourLink = /https:\/\/omjade\.com[\w\-./]*[\w/]/g;

const shell = (brand: Brand, inner: string, why = "") => {
  const b = brands[brand];
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width"></head><body style="margin:0;padding:0;background:${b.paper}">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${b.paper}"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;background:#FFFFFF;border-radius:16px;overflow:hidden">
<tr><td style="background:${b.dark};padding:18px 28px;${font}font-size:22px;font-weight:bold;color:#F4F4F1">${b.logo}<span style="color:${b.accent}">.</span></td></tr>
<tr><td style="padding:28px;${font}font-size:16px;line-height:1.55;color:#0E0E0E">${inner}</td></tr>
<tr><td style="padding:18px 28px;border-top:1px solid #E6E6E1;${font}font-size:13px;line-height:1.5;color:#55575C">${b.foot}<br><a href="https://omjade.com${brand === "labs" ? "/labs" : brand === "society" ? "/community" : ""}" style="color:#55575C">omjade.com${brand === "labs" ? "/labs" : brand === "society" ? "/community" : ""}</a>${why && `<br>${esc(why)}`}</td></tr>
</table></td></tr></table></body></html>`;
};

// A title, every answer in a table, the message and a button. Empty answers are left out.
export function viewHtml(v: MailView): string {
  const rows = (v.rows ?? []).filter(([, x]) => x).map(([k, x]) => `<tr><td style="padding:10px 14px 10px 0;border-bottom:1px solid #E6E6E1;${font}font-size:14px;color:#55575C;vertical-align:top;width:130px">${esc(k)}</td><td style="padding:10px 0;border-bottom:1px solid #E6E6E1;${font}font-size:15px;color:#0E0E0E;word-break:break-word"><b>${lines(x)}</b></td></tr>`).join("");
  const b = brands[v.brand];
  return shell(v.brand, `<h1 style="margin:0 0 16px;font-size:24px;line-height:1.25">${esc(v.title)}</h1>
${v.intro ? v.intro.split(/\n\n+/).map((p) => `<p style="margin:0 0 16px">${lines(p)}</p>`).join("") : ""}
${rows && `<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${rows}</table>`}
${v.message ? `<p style="margin:22px 0 8px;font-size:14px;color:#55575C">Message</p><div style="background:#F7F7F4;border-left:4px solid ${b.accent};border-radius:8px;padding:16px 18px;word-break:break-word">${lines(v.message)}</div>` : ""}
${v.button ? `<p style="margin:24px 0 0"><a href="${esc(v.button.url)}" style="display:inline-block;background:${b.dark};color:#FFFFFF;text-decoration:none;font-weight:bold;padding:13px 24px;border-radius:999px">${esc(v.button.label)}</a></p>` : ""}
${v.link ? `<p style="margin:16px 0 0;font-size:14px"><a href="${esc(v.link.url)}" style="color:#0E0E0E">${esc(v.link.label)}</a></p>` : ""}`, v.why);
}

// Alerts and the daily summary: the plain text in the same frame, with links to our own site made clickable.
export const textHtml = (text: string) => shell("om", text.split(/\n\n+/).map((p) => `<p style="margin:0 0 16px;word-break:break-word">${lines(p).replace(ourLink, (u) => `<a href="${u}" style="color:#0E0E0E;font-weight:bold">${u}</a>`)}</p>`).join("\n"));
