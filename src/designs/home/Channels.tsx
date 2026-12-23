import BrandIcon from "@/components/BrandIcon";
import Reels from "@/components/Reels";
import { socials } from "@/content/socials";

export default function Channels() {
  return (
    <section id="channels" style={{ background: "#0E0E0E", color: "#F4F4F1", padding: "var(--sec) 0", overflow: "hidden" }}>
      <div className="wrap ch-h reveal">
        <span className="mono" style={{ color: "#C8F542" }}>02 · Watch and follow</span>
        <h2 className="disp big-h" style={{ color: "#F4F4F1" }}>New every week, on the app you already open.</h2>
        <p>Reels for the quick version, YouTube for the deep dive, LinkedIn for AI at work.</p>
      </div>
      <Reels />
      <nav className="wrap ch-l" aria-label="Follow Om Jade">
        {socials.map(({ brand, name, handle, href }) => (
          <a key={brand} href={href} target="_blank" rel="noopener noreferrer me">
            <BrandIcon name={brand} size={20} />
            <span><b>{name}</b><small>{handle}</small></span>
          </a>
        ))}
      </nav>
    </section>
  );
}
