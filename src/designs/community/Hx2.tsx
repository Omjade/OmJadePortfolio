import { live } from "@/lib/sections";
import Link from "next/link";
import Wrap from "./Wrap";

export default function Hx2() {
  return (
    <section className="hx2">
      <div className="wrap hx2-top reveal">
        {" "}
        <div>
          <span className="pill">
            <svg aria-hidden="true" width="26" height="26" viewBox="0 0 40 40">
              <rect width="40" height="40" rx="12" fill="#0E0E0E" />
              <text x="20" y="26" textAnchor="middle" fontFamily="Inter Tight, Inter, sans-serif" fontWeight="800" fontSize="15" letterSpacing="-.8" fill="#FFFFFF">
                mas
                <tspan fill="#C8F542">
                  .
                </tspan>
              </text>
            </svg>
            <span style={{ font: "800 17px/1 var(--f-tight)", letterSpacing: "-.045em", color: "#0E0E0E", whiteSpace: "nowrap" }}>
              modern ai society
              <i style={{ color: "#C8F542", fontStyle: "normal" }}>
                .
              </i>
            </span>
            <span className="sep" />
            by Om Jade
          </span>
          {" "}
          <h1 className="mega">
            Use AI.
            <br />
            {"Don't just "}
            <span className="hl">
              read about it.
            </span>
          </h1>
        </div>
        {" "}
        <div className="hx2-side">
          <p className="lead">
            The global AI community for people who want to use AI: daily AI news, the tools that matter, step-by-step builds and help when you get stuck.
          </p>
          {" "}
          <div className="price-line">
            <span className="was">
              $9
            </span>
            <span className="big">
              $6
            </span>
            <span className="per">
              /month
              <br />
              <small>
                for life
              </small>
            </span>
          </div>
          {" "}
          <div className="acts">
            <a href="#join" className="btn dark">
              {"Join the community "}
              <span className="ar" aria-hidden="true">
                →
              </span>
            </a>
            {live.course && (
<Link href="/free#course" className="btn">
              Free 7-day course
            </Link>
)}
          </div>
          {" "}
          <span className="fine">
            Founding offer, limited time · or $60 a year
          </span>
        </div>
      </div>
      {" "}
      <Wrap />
      {" "}
      <div className="wrap who">
        <span className="mono">
          Built for
        </span>
        <span>
          Beginners
        </span>
        <span>
          Students
        </span>
        <span>
          Professionals
        </span>
        <span>
          Creators
        </span>
        <span>
          Founders
        </span>
        <span>
          Small businesses
        </span>
        <span>
          Builders
        </span>
      </div>
    </section>
  );
}
