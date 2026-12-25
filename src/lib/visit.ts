// Rules for the site's own visit statistics. No cookie, no visitor ID and no IP address is ever stored:
// one row holds a page, where the visit came from, the country and the kind of device.
export const areas = {
  main: { name: "Om Jade", about: "Home, About, Portfolio, Contact", path: "/" },
  blog: { name: "Blog and news", about: "Posts, topics, news", path: "/blog" },
  labs: { name: "Jade AI Labs", about: "Agency pages and audit requests", path: "/labs" },
  community: { name: "Modern AI Society", about: "Community page", path: "/community" },
  store: { name: "Store", about: "Products", path: "/store" },
} as const;
export type Area = keyof typeof areas;

export function areaOf(path: string): Area {
  const first = path.split("/")[1];
  if (first === "labs" || first === "community" || first === "store") return first;
  return first === "blog" || first === "news" ? "blog" : "main";
}

const ai = /(^|\.)(chatgpt\.com|openai\.com|perplexity\.ai|claude\.ai|copilot\.microsoft\.com|gemini\.google\.com)$/;
const groups: [RegExp, string][] = [
  [ai, "AI answers"], // before Search, because Gemini is on google.com
  [/(^|\.)(google|bing|duckduckgo|yahoo|ecosia|brave|yandex|baidu)\./, "Search"],
  [/(^|\.)(instagram|facebook|youtube|linkedin|twitter|threads|reddit|pinterest|tiktok|whatsapp)\.|^(x\.com|t\.co|lnkd\.in|youtu\.be|l\.wl\.co)$/, "Social"],
  [/(^|\.)skool\.com$|(^|\.)gumroad\.com$/, "Skool and Gumroad"],
];
// Where a visit came from, in plain words.
export function channelOf(host: string, utmMedium = ""): string {
  if (/^e-?mail$|newsletter/i.test(utmMedium)) return "Email";
  if (/^(cpc|ppc|paid|ads?)$/i.test(utmMedium)) return "Ads";
  if (!host) return "Direct";
  return groups.find(([re]) => re.test(host))?.[1] ?? "Other sites";
}

// Pages where a visitor joins, books, buys or writes. Clicks that lead there are counted as button clicks.
export const isGoal = (p: string) => /^\/(community|contact|starter-kit|labs\/(book|contact)|store\/[\w-]+)\/?$/.test(p);

export const deviceOf = (ua: string) => (/ipad|tablet|(android(?!.*mobile))/i.test(ua) ? "Tablet" : /mobi|iphone|android/i.test(ua) ? "Phone" : "Computer");
export const isBot = (ua: string) => !ua || /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|axios|node/i.test(ua);
export const cleanPath = (p: unknown) => (typeof p === "string" && /^\/[\w\-./]{0,199}$/.test(p) && !/^\/(admin|api)(\/|$)/.test(p) ? p.replace(/(.)\/$/, "$1") : null);
export const cleanHost = (h: unknown) => (typeof h === "string" && /^[a-z0-9.-]{3,100}$/i.test(h) ? h.toLowerCase().replace(/^www\./, "") : "");
export const cleanTag = (t: unknown) => (typeof t === "string" ? t.replace(/[^\w\-. ]/g, "").slice(0, 60) : "");
