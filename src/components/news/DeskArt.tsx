import BrandIcon from "@/components/BrandIcon";
import type { Story } from "@/content/news";

// Card artwork: the company's real logo, or a simple icon for the desk.
const icon: Record<Story["desk"], React.ReactNode> = {
  ai: <><rect x="6" y="6" width="12" height="12" rx="3" /><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4" /></>,
  launches: <><path d="M12 15c-2-2-3-5-2-9 4-2 8-1 10 1-1 4-4 7-8 8z" /><path d="M9 13l-4 1 2-4M11 15l-1 4 4-2" /></>,
  "big-tech": <><path d="M4 21V5l8-3v19M12 9l8 3v9M2 21h20" /><path d="M7 8h2M7 12h2M7 16h2M15 14h2M15 17h2" /></>,
  startups: <><rect x="5" y="9" width="14" height="10" rx="3" /><path d="M12 9V5M9 5h6M9 13v2M15 13v2M2 13v3M22 13v3" /></>,
  tech: <><rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" /></>,
  compare: <path d="M12 3v18M5 7h14M5 7l-3 6h6zM19 7l-3 6h6z" />,
  policy: <><path d="M12 3v18M7 21h10M4 7h16" /><path d="M4 7l-3 7h6zM20 7l-3 7h6z" /></>,
};
export default function DeskArt({ s, size = 56 }: { s: Pick<Story, "desk" | "brand">; size?: number }) {
  if (s.brand) return <BrandIcon name={s.brand} size={size} />;
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">{icon[s.desk]}</svg>;
}
