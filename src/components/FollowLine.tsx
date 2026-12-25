import BrandIcon from "@/components/BrandIcon";
import { followLinks } from "@/content/socials";
import "./follow-line.css";

// One small line that asks a reader to follow, shown once per page after they have finished reading.
// Business posts put LinkedIn first. Sales pages (Labs, store, community) stay without it, so nobody is sent away before they act.
export default function FollowLine({ text = "Follow me for short AI videos", business = false }: { text?: string; business?: boolean }) {
  return (
    <nav className="follow-line" aria-label="Follow Om Jade">
      <span>{text}</span>
      <div>
        {followLinks(business).map((s) => (
          <a key={s.brand} href={s.href} target="_blank" rel="noopener noreferrer me">
            <BrandIcon name={s.brand} size={16} />
            {s.name}
          </a>
        ))}
      </div>
    </nav>
  );
}
