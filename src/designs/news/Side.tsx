import Link from "next/link";


export default function Side() {
  return (
    <aside className="side">
      {" "}
      <div className="s-box dark">
        <span className="mono" style={{ color: "#C8F542" }}>
          Today's brief · 5 stories
        </span>
        <ol>
          <li>
            <b>
              01
            </b>
            <span>
              {"[AI] "}
              <i className="skl" style={{ width: "70%" }} />
            </span>
          </li>
          <li>
            <b>
              02
            </b>
            <span>
              {"[Startups] "}
              <i className="skl" style={{ width: "70%" }} />
            </span>
          </li>
          <li>
            <b>
              03
            </b>
            <span>
              {"[Big Tech] "}
              <i className="skl" style={{ width: "70%" }} />
            </span>
          </li>
          <li>
            <b>
              04
            </b>
            <span>
              {"[Launch] "}
              <i className="skl" style={{ width: "70%" }} />
            </span>
          </li>
          <li>
            <b>
              05
            </b>
            <span>
              {"[Tech] "}
              <i className="skl" style={{ width: "70%" }} />
            </span>
          </li>
        </ol>
        {" "}
        <a href="#brief" className="btn lime" style={{ justifyContent: "center" }}>
          {"Get it every morning "}
          <span className="ar" aria-hidden="true">
            →
          </span>
        </a>
      </div>
      {" "}
      <div className="s-box lime">
        <span className="mono" style={{ color: "#0E0E0E" }}>
          Tool of the day
        </span>
        <div className="tod">
          <span className="tod-i">
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 3 5 14h6l-1 7 8-11h-6z" />
            </svg>
          </span>
          <div>
            <b>
              [Tool name]
            </b>
            <small>
              [What it does, in 8 words]
            </small>
          </div>
        </div>
        {" "}
        <div className="tod-m">
          <span>
            Free tier: [yes or no]
          </span>
          <span>
            Best for: [who]
          </span>
        </div>
      </div>
      {" "}
      <div className="s-box disc">
        <svg aria-hidden="true" width="34" height="34" viewBox="0 0 40 40">
          <rect width="40" height="40" rx="12" fill="#0E0E0E" />
          <text x="20" y="26" textAnchor="middle" fontFamily="Inter Tight, Inter, sans-serif" fontWeight="800" fontSize="15" letterSpacing="-.8" fill="#FFFFFF">
            mas
            <tspan fill="#C8F542">
              .
            </tspan>
          </text>
        </svg>
        <b>
          Discuss today's news
        </b>
        <p>
          Members talk through the stories that matter inside Modern AI Society.
        </p>
        <Link href="/community" className="t-go">
          {"Join for $6/month "}
          <span className="ar" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
      {" "}
    </aside>
  );
}
