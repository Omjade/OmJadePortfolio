import BrandIcon from "@/components/BrandIcon";
import { site } from "@/lib/site";
export default function Reveal() {
  return (
    <div className="reveal" style={{ flex: "1 1 440px", minWidth: "0", display: "flex", flexDirection: "column", gap: "28px" }}>
      {" "}
      <span className="mono" style={{ color: "#C8F542" }}>
        02 · Watch and follow
      </span>
      {" "}
      <h2 className="disp big-h" style={{ fontSize: "60px", lineHeight: "1", color: "#F4F4F1" }}>
        New every week, on the app you already open.
      </h2>
      {" "}
      <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#A3A6AD", maxWidth: "460px" }}>
        Reels for the quick version, YouTube for the deep dive, LinkedIn for AI at work. Some recent Shorts are below.
      </p>
      {" "}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        {" "}
        <a href={site.social.instagram} className="chip" target="_blank" rel="noopener noreferrer me">
          <span className="ic">
            <BrandIcon name="instagram" size={20} />
          </span>
          <span>
            <span className="nm">
              Instagram
            </span>
            <span className="hd">
              @omjade_2854
            </span>
          </span>
        </a>
        {" "}
        <a href={site.social.youtube} className="chip" target="_blank" rel="noopener noreferrer me">
          <span className="ic">
            <BrandIcon name="youtube" size={20} />
          </span>
          <span>
            <span className="nm">
              YouTube
            </span>
            <span className="hd">
              @OmJade2854
            </span>
          </span>
        </a>
        {" "}
        <a href={site.social.linkedin} className="chip" target="_blank" rel="noopener noreferrer me">
          <span className="ic">
            <BrandIcon name="linkedin" size={20} />
          </span>
          <span>
            <span className="nm">
              LinkedIn
            </span>
            <span className="hd">
              /in/om-jade
            </span>
          </span>
        </a>
        {" "}
        <a href={site.social.x} className="chip" target="_blank" rel="noopener noreferrer me">
          <span className="ic">
            <BrandIcon name="x" size={20} />
          </span>
          <span>
            <span className="nm">
              X
            </span>
            <span className="hd">
              @omjade2854
            </span>
          </span>
        </a>
        {" "}
        <a href={site.social.facebook} className="chip" target="_blank" rel="noopener noreferrer me">
          <span className="ic">
            <BrandIcon name="facebook" size={20} />
          </span>
          <span>
            <span className="nm">
              Facebook
            </span>
            <span className="hd">
              Om Jade
            </span>
          </span>
        </a>
        {" "}
      </div>
      {" "}
    </div>
  );
}
