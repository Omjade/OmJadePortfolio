import { communityFaq } from "@/content/faqs";
import Pic from "@/components/Pic";
import Hx2 from "./Hx2";
import Logos from "./Logos";
import Inside from "./Inside";
import How from "./How";
import Tracks from "./Tracks";
import Join from "./Join";

export default function Pg() {
  return (
    <div className="pg">
      
      <Hx2 />
      <Logos />
      <Inside />
      <How />
      <Tracks />
      <Join />
      <section className="sec">
        <div className="wrap fd">
          {" "}
          <div className="fd-pic">
            <Pic src="/images/om-jade-portrait.jpg" alt="Om Jade, founder of Modern AI Society" preload />
            <span className="fd-tag">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 40 40">
                <rect width="40" height="40" rx="12" fill="#0E0E0E" />
                <text x="20" y="26" textAnchor="middle" fontFamily="Inter Tight, Inter, sans-serif" fontWeight="800" fontSize="15" letterSpacing="-.8" fill="#FFFFFF">
                  mas
                  <tspan fill="#C8F542">
                    .
                  </tspan>
                </text>
              </svg>
              Founder
            </span>
          </div>
          {" "}
          <div className="fd-t">
            <span className="k dotk">
              Who runs it
            </span>
            <h2>
              {"Hosted by "}
              <span className="hl">
                Om Jade.
              </span>
            </h2>
            {" "}
            <p>
              Om is an Agentic AI Engineer and AI creator. He builds AI agents and automations in his day job, and explains AI to people on Instagram, YouTube, LinkedIn, X and Facebook.
            </p>
            {" "}
            <p>
              Modern AI Society is where he teaches it properly: step by step, with the templates he uses.
            </p>
            {" "}
            <div className="fd-s">
              <div>
                <b>
                  20K+
                </b>
                <span>
                  monthly views across platforms
                </span>
              </div>
              <div>
                <b>
                  5
                </b>
                <span>
                  platforms
                </span>
              </div>
              <div>
                <b>
                  2K+
                </b>
                <span>
                  LinkedIn connections
                </span>
              </div>
            </div>
          </div>
          {" "}
        </div>
      </section>
      <section className="sec soft">
        <div className="wrap faq">
          <div>
            <span className="k dotk">
              Questions
            </span>
            <h2>
              Before you join
            </h2>
          </div>
          <div>
            {communityFaq.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <div className="cta-band">
            <div>
              <span className="mono" style={{ color: "#0E0E0E" }}>
                Modern AI Society
              </span>
              <h2>
                Stop reading about AI. Start using it.
              </h2>
            </div>
            {" "}
            <div style={{ display: "flex", flexDirection: "column", gap: "12px", alignItems: "flex-start" }}>
              <a href="#join" className="btn dark">
                {"Choose your plan "}
                <span className="ar" aria-hidden="true">
                  →
                </span>
              </a>
              <span style={{ fontSize: "14px" }}>
                Monthly or yearly. Cancel any time.
              </span>
            </div>
            {" "}
            <div className="cbars" aria-hidden="true">
              <i style={{ height: "120px" }} />
              <i style={{ height: "200px" }} />
              <i style={{ height: "290px" }} />
            </div>
          </div>
        </div>
      </section>
      
    </div>
  );
}
