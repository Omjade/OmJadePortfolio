import Link from "next/link";
import { isLive, type SectionKey } from "@/lib/sections";
import { site } from "@/lib/site";
import "./site.css";

type L = { label: string; href: string; section?: SectionKey };

const columns: { title: string; links: L[] }[] = [
  {
    title: "Learn",
    links: [
      { label: "AI News", href: "/news", section: "news" },
      { label: "Blog", href: "/blog", section: "blog" },
      { label: "Free guides", href: "/free", section: "free" },
      { label: "The Weekly", href: "/#newsletter" },
    ],
  },
  {
    title: "Go further",
    links: [
      { label: "Modern AI Society", href: "/community", section: "community" },
      { label: "Store", href: "/store", section: "store" },
      { label: "Jade AI Labs", href: "/labs", section: "labs" },
    ],
  },
  {
    title: "Om Jade",
    links: [
      { label: "About", href: "/about" },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Contact", href: "/contact" },
      { label: "Brand partnerships", href: "/contact?topic=brand" },
    ],
  },
];

const social = [
  { label: "Instagram", href: site.social.instagram, icon: <><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /></> },
  { label: "YouTube", href: site.social.youtube, icon: <><rect x="2.5" y="5.5" width="19" height="13" rx="4" /><path d="M10 9.5l5 2.5-5 2.5z" /></> },
  { label: "LinkedIn", href: site.social.linkedin, icon: <><rect x="3.5" y="3.5" width="17" height="17" rx="3" /><path d="M8 10.5v6M12 16.5v-3.5a2.5 2.5 0 0 1 5 0v3.5M12 10.5v6" /></> },
  { label: "X", href: site.social.x, icon: <path d="M4 4l16 16M20 4L4 20" /> },
  { label: "Facebook", href: site.social.facebook, icon: <><circle cx="12" cy="12" r="8.5" /><path d="M13.5 20.5V12h2.5M13.5 12V9.8a1.8 1.8 0 0 1 1.8-1.8h1.2M10.5 12h3" /></> },
];

const legal = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
  { label: "Refunds", href: "/refunds" },
  { label: "Affiliate disclosure", href: "/disclosure" },
];

export default function SiteFooter() {
  return (
    <footer className="oj-footer">
      <div className="oj-wrap">
        <div className="oj-foot-cols">
          <div className="oj-foot-brand">
            <Link href="/" className="oj-logo" aria-label="omjade, Om Jade home">
              omjade<i>.</i>
            </Link>
            <p>Agentic AI Engineer and AI creator. Real AI, built and explained.</p>
            <div className="oj-social">
              {social.map((s) => (
                <a key={s.label} href={s.href} className="oj-sq" aria-label={s.label} target="_blank" rel="noopener noreferrer me">
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F4F4F1" strokeWidth="1.8">
                    {s.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>
          {columns.map((c) => {
            const links = c.links.filter((l) => isLive(l.section));
            if (!links.length) return null;
            return (
              <div className="oj-fl" key={c.title}>
                <span className="mono">{c.title}</span>
                {links.map((l) => (
                  <Link key={l.label} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </div>
            );
          })}
        </div>
        <p className="oj-wordmark" aria-hidden="true">
          omjade<span>.</span>
        </p>
        <div className="oj-foot-bottom">
          <span>© {new Date().getFullYear()} Om Jade. Made for curious people everywhere.</span>
          <nav aria-label="Legal">
            {legal.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
