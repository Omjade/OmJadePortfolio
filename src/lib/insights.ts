// "What to do next" on /admin/analysis: plain rules on real numbers, most urgent first.
export type Facts = {
  missing: string[]; // services that still need keys
  unanswered: number; oldestHours: number; failed: number;
  visits: number; prevVisits: number; signups: number; days: number;
  topChannel?: { name: string; n: number };
  weakPage?: { path: string; views: number };
  labsViews: number; audits: number; storeViews: number; storeClicks: number; communityViews: number; communityClicks: number;
  daysSincePost: number;
};
export type Step = { level: "now" | "soon" | "grow"; title: string; why: string; href?: string };

export function nextSteps(f: Facts): Step[] {
  const s: Step[] = [];
  if (f.failed) s.push({ level: "now", title: `Retry ${f.failed} failed ${f.failed === 1 ? "delivery" : "deliveries"}`, why: "Someone may be waiting for an email.", href: "/admin/deliveries" });
  if (f.unanswered) s.push({ level: f.oldestHours >= 36 ? "now" : "soon", title: `Answer ${f.unanswered} ${f.unanswered === 1 ? "message" : "messages"}`, why: `The site promises a reply within two working days. The oldest has waited ${f.oldestHours < 48 ? `${Math.round(f.oldestHours)} hours` : `${Math.floor(f.oldestHours / 24)} days`}.`, href: "/admin/messages" });
  if (f.missing.length) s.push({ level: "now", title: `Connect ${f.missing.join(", ")}`, why: "These parts of the site don't work until their keys are added in Vercel.", href: "/admin/setup" });
  if (f.visits >= 30 && f.prevVisits >= 30 && f.visits < f.prevVisits * 0.7) s.push({ level: "soon", title: "Visits are down", why: `${f.visits} visits, compared with ${f.prevVisits} in the ${f.days} days before. Check which source dropped below.` });
  if (f.weakPage) s.push({ level: "soon", title: `Improve the offer on ${f.weakPage.path}`, why: `${f.weakPage.views} views and no signups in this period. Try a clearer first line and one offer near the top.`, href: f.weakPage.path });
  if (f.labsViews >= 50 && !f.audits) s.push({ level: "soon", title: "Labs gets views but no audit requests", why: `${f.labsViews} views, 0 requests. Add a real result or example, and make the audit button the main choice.`, href: "/labs" });
  if (f.storeViews >= 50 && !f.storeClicks) s.push({ level: "soon", title: "Store gets views but no clicks to Gumroad", why: `${f.storeViews} views, 0 clicks. Show the product working in a short video near the price.`, href: "/store" });
  if (f.communityViews >= 50 && !f.communityClicks) s.push({ level: "soon", title: "Community gets views but no clicks to Skool", why: `${f.communityViews} views, 0 clicks. Show what members got this week above the price.`, href: "/community" });
  if (f.daysSincePost >= 7) s.push({ level: "grow", title: "Publish a new post", why: `The newest post is ${f.daysSincePost} days old. One useful post a week is a steady pace.` });
  if (f.topChannel && f.topChannel.n >= 10) s.push({ level: "grow", title: `Do more of what works: ${f.topChannel.name}`, why: `It brought ${f.topChannel.n} of ${f.visits} visits in this period.` });
  if (f.visits < 30) s.push({ level: "grow", title: "Bring the first visitors", why: "There is too little data to compare pages yet. Share one post on each of your channels, with a link to the page.", href: "/blog" });
  const order = { now: 0, soon: 1, grow: 2 };
  return s.sort((a, b) => order[a.level] - order[b.level]);
}
