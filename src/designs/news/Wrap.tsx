import Link from "next/link";
import Side from "./Side";

export default function Wrap() {
  return (
    <div className="wrap nb">
      <div className="nb-main">
        <article className="top-s">
          <div className="ts-img">
            <div className="ts-grid" />
            <span className="ts-tag">
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3" />
              </svg>
              Top story · [Desk]
            </span>
            <span className="ts-cap">
              [Image: official screenshot or press photo, with credit]
            </span>
          </div>
          {" "}
          <div className="ts-b">
            <span className="ts-n">
              01
            </span>
            <h2>
              [Top story headline in 8 to 12 plain words]
            </h2>
            {" "}
            <p className="ts-d">
              [One-sentence summary a reader could quote: who did what, and when.]
            </p>
            <div className="w3">
              <div>
                <span className="mono">
                  What happened
                </span>
                <i className="skl" style={{ width: "96%" }} />
                <i className="skl" style={{ width: "70%" }} />
              </div>
              <div>
                <span className="mono">
                  Why it matters
                </span>
                <i className="skl" style={{ width: "96%" }} />
                <i className="skl" style={{ width: "70%" }} />
              </div>
              <div>
                <span className="mono">
                  Try this
                </span>
                <i className="skl" style={{ width: "96%" }} />
                <i className="skl" style={{ width: "70%" }} />
              </div>
            </div>
            {" "}
            <div className="src-l">
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
              </svg>
              <span>
                Verified with:
              </span>
            </div>
            <div className="lk2">
              <a href="#" className="ex">
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                </svg>
                [Official post or release notes]
              </a>
              <a href="#" className="ex">
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
                </svg>
                [Second source]
              </a>
              <Link href="/blog" className="in">
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 20h4L19 9l-4-4L4 16z" />
                  <path d="m13 7 4 4" />
                </svg>
                Explainer: [related omjade post]
              </Link>
              <Link href="/store" className="in">
                <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M13 3 5 14h6l-1 7 8-11h-6z" />
                </svg>
                Try it: [related tool or template]
              </Link>
            </div>
          </div>
        </article>
      </div>
      <Side />
    </div>
  );
}
