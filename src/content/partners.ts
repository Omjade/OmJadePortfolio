// Affiliate partners. In a post, write [Try n8n](partner:n8n) and never paste the affiliate address itself.
// While `link` is empty the reader goes to the normal website and no commission is involved.
// Once Om has joined, paste the personal link into `link`: every post that names the partner then uses it,
// the link gets rel="sponsored" (Google asks for this) and the post shows the affiliate note near the top.
// Rates and rules change, so check the programme page before writing about a partner.
export type Partner = { name: string; site: string; link: string };

export const partners: Record<string, Partner> = {
  semrush: { name: "Semrush", site: "https://www.semrush.com/", link: "" },
  systeme: { name: "Systeme.io", site: "https://systeme.io/", link: "" },
  hostinger: { name: "Hostinger", site: "https://www.hostinger.com/", link: "" },
  make: { name: "Make", site: "https://www.make.com/", link: "" },
  n8n: { name: "n8n", site: "https://n8n.io/", link: "" },
  submagic: { name: "Submagic", site: "https://www.submagic.co/", link: "" },
  higgsfield: { name: "Higgsfield", site: "https://higgsfield.ai/", link: "" },
  opusclip: { name: "OpusClip", site: "https://www.opus.pro/", link: "" },
  synthesia: { name: "Synthesia", site: "https://www.synthesia.io/", link: "" },
  elevenlabs: { name: "ElevenLabs", site: "https://elevenlabs.io/", link: "" },
};

// Turns partner:<id> links in finished HTML into real ones. An unknown id stops the build, so no reader meets a dead link.
export function partnerLinks(html: string, list: Record<string, Partner> = partners) {
  let paid = false;
  const out = html.replace(/href="partner:([^"]*)"/g, (_, id: string) => {
    const p = Object.hasOwn(list, id) ? list[id] : undefined;
    if (!p) throw new Error(`unknown partner "${id}", add it to src/content/partners.ts`);
    if (p.link) paid = true;
    const href = (p.link || p.site).replace(/&/g, "&amp;").replace(/"/g, "&quot;");
    return `href="${href}" target="_blank" rel="${p.link ? "sponsored noopener" : "noopener"}"`;
  });
  return { html: out, paid };
}
