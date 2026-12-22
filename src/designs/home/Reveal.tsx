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
        Reels for the quick version, YouTube for the deep dive, LinkedIn for AI at work. These previews show my newest post on each.
      </p>
      {" "}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
        {" "}
        <a href={site.social.instagram} className="chip" target="_blank" rel="noopener noreferrer me">
          <span className="ic">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2">
              <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle cx="17.2" cy="6.8" r=".8" />
            </svg>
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
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2">
              <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
              <path d="M10 9.5l5 2.5-5 2.5z" />
            </svg>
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
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2">
              <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
              <path d="M8 10.5v6M8 7.5v.1M12 16.5v-3.5a2.5 2.5 0 0 1 5 0v3.5M12 10.5v6" />
            </svg>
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
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2.2">
              <path d="M4 4l16 16M20 4L4 20" />
            </svg>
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
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#0E0E0E" strokeWidth="2">
              <circle cx="12" cy="12" r="8.5" />
              <path d="M13.5 20.5V12h2.5M13.5 12V9.8a1.8 1.8 0 0 1 1.8-1.8h1.2M10.5 12h3" />
            </svg>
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
