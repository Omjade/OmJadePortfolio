import Link from "next/link";
import SrT from "./SrT";

export default function Sr() {
  return (
    <div className="sr">
      <SrT />
      {" "}
      <div className="sr-side">
        <article className="ns big">
          <div className="ns-v">
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 15c-2-2-3-5-2-9 4-2 8-1 10 1-1 4-4 7-8 8z" />
              <path d="M9 13l-4 1 2-4M11 15l-1 4 4-2" />
            </svg>
            <span className="ns-d">
              [Startups]
            </span>
          </div>
          <h3>
            [Headline, plain words]
          </h3>
          <p>
            [Why it matters to you, in one line.]
          </p>
          <div className="lk2">
            <a href="#" className="ex">
              <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
              </svg>
              [Official source]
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
              Related: [omjade guide]
            </Link>
          </div>
          <span className="ns-m">
            [Date, time] · Updated [time]
          </span>
        </article>
      </div>
    </div>
  );
}
