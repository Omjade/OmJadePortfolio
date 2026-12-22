import SubscribeForm from "@/components/forms/SubscribeForm";
import Link from "next/link";


export default function Wrap6() {
  return (
    <div className="wrap brief">
      {" "}
      <div>
        <span className="k dotk">
          The daily AI brief
        </span>
        <h2>
          {"Five AI stories. "}
          <span className="hl">
            Two minutes.
          </span>
          {" Every morning."}
        </h2>
        {" "}
        <p className="cmp-p">
          What happened, why it matters to you, and one thing to try. Free, in your inbox.
        </p>
        {" "}
        <SubscribeForm list="daily-brief" source="free-brief" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div className="brief-form">
              <label htmlFor="brief-email" className="sr-only">Email address</label>
              <input id="brief-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className="bf-in" />
              <button type="submit" className="btn dark">
                Get the brief <span className="ar" aria-hidden="true">→</span>
              </button>
            </div>
          </SubscribeForm>
        {" "}
        <Link href="/news" className="t-go" style={{ marginTop: "18px", display: "inline-flex" }}>
          {"Read today's brief on the site "}
          <span className="ar" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
      {" "}
      <div className="phone2">
        <div className="p2-in">
          <div className="p2-top">
            <span>
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 32 32">
                <rect width="32" height="32" rx="9" fill="#0E0E0E" />
                <text x="16" y="22.5" textAnchor="middle" fontFamily="Inter Tight, Inter, sans-serif" fontWeight="800" fontSize="19" letterSpacing="-1" fill="#FFFFFF">
                  o
                  <tspan fill="#C8F542">
                    .
                  </tspan>
                </text>
              </svg>
            </span>
            <b>
              The Daily AI Brief
            </b>
          </div>
          <div className="p2-r">
            <span className="p2-n">
              01
            </span>
            <div>
              <i className="skl" style={{ width: "90%" }} />
              <i className="skl" style={{ width: "60%" }} />
            </div>
          </div>
          <div className="p2-r">
            <span className="p2-n">
              02
            </span>
            <div>
              <i className="skl" style={{ width: "90%" }} />
              <i className="skl" style={{ width: "60%" }} />
            </div>
          </div>
          <div className="p2-r">
            <span className="p2-n">
              03
            </span>
            <div>
              <i className="skl" style={{ width: "90%" }} />
              <i className="skl" style={{ width: "60%" }} />
            </div>
          </div>
          <div className="p2-r">
            <span className="p2-n">
              04
            </span>
            <div>
              <i className="skl" style={{ width: "90%" }} />
              <i className="skl" style={{ width: "60%" }} />
            </div>
          </div>
          <div className="p2-r">
            <span className="p2-n">
              05
            </span>
            <div>
              <i className="skl" style={{ width: "90%" }} />
              <i className="skl" style={{ width: "60%" }} />
            </div>
          </div>
          <div className="p2-try">
            <small>
              Try this today
            </small>
            <i className="skl" style={{ width: "80%" }} />
          </div>
        </div>
      </div>
      {" "}
    </div>
  );
}
