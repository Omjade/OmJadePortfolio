// Which sections are live. A link to a section shows only when it is true, so there are never dead links.
// Flip a flag when its phase passes the quality gates (plan section 9).
export const live = {
  // The stories are drafts until Om approves them: shown on this computer, hidden on the live site. Then set this to true.
  news: process.env.NODE_ENV !== "production",
  blog: true,
  free: false, // phase 2
  community: true,
  store: true,
  labs: true,
  course: false, // phase 2: AI in 7 Days emails written and approved in Kit
  dailyBrief: false, // phase 2: someone approves an issue every day
};

export type SectionKey = keyof typeof live;

export const nav: { label: string; href: string; section?: SectionKey }[] = [
  { label: "AI News", href: "/news", section: "news" },
  { label: "Blog", href: "/blog", section: "blog" },
  { label: "Free", href: "/free", section: "free" },
  { label: "Store", href: "/store", section: "store" },
  { label: "Community", href: "/community", section: "community" },
  { label: "Jade AI Labs", href: "/labs", section: "labs" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const isLive = (s?: SectionKey) => !s || live[s];

export const liveNav = () => nav.filter((n) => isLive(n.section));
