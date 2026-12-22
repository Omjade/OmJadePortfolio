import { live } from "@/lib/sections";
import { offers } from "@/lib/site";
import Link from "next/link";


export default function Acc() {
  return (
    <div className="acc reveal">
      {" "}
      <Link href={live.labs ? "/labs" : "/contact?topic=ai-project"} className="pn on" style={{ background: "#0E0E0E", color: "#F4F4F1" }}>
        {" "}
        <div className="bg" data-picture-slot="" style={{ background: "#1C1D20" }} />
        {" "}
        <span data-clip-ok className="mono" style={{ color: "#C8F542" }}>
          01 · Jade AI Labs
        </span>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span className="verb" style={{ color: "#F4F4F1" }}>
            Build
          </span>
          {" "}
          <div className="more">
            <p style={{ color: "#C9CAC4" }}>
              Agents, automations and websites for businesses. Built on your tools, tested on your real data, handed over with training.
            </p>
            <span className="btn" style={{ background: "#C8F542", color: "#0E0E0E", alignSelf: "flex-start" }}>
              {"Book a free call "}
              <span className="ar" aria-hidden="true">
                →
              </span>
            </span>
          </div>
        </div>
        {" "}
      </Link>
      {" "}
      <a href="#channels" className="pn" style={{ background: "#C8F542" }}>
        {" "}
        <div className="bg" data-picture-slot="" style={{ background: "#B5E03A" }} />
        {" "}
        <span data-clip-ok className="mono" style={{ color: "#0E0E0E" }}>
          02 · Content
        </span>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span className="verb">
            Create
          </span>
          {" "}
          <div className="more">
            <p>
              Short explainers and deep dives on the AI everyone's talking about, posted every week wherever you scroll.
            </p>
            <span className="btn" style={{ background: "#0E0E0E", color: "#FFFFFF", alignSelf: "flex-start" }}>
              {"Watch the latest "}
              <span className="ar" aria-hidden="true">
                →
              </span>
            </span>
          </div>
        </div>
        {" "}
      </a>
      {" "}
      <Link href={live.community ? "/community" : "#newsletter"} className="pn" style={{ background: "#F2F2EE" }}>
        {" "}
        <div className="bg" data-picture-slot="" style={{ background: "#E6E6E0" }} />
        {" "}
        <span data-clip-ok className="mono" style={{ color: "#0E0E0E" }}>
          03 · Modern AI Society
        </span>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span className="verb">
            Teach
          </span>
          {" "}
          <div className="more">
            <p>
              A global community learning AI by building it. Real projects and people to ask when you're stuck.
            </p>
            <span style={{ display: "flex", alignItems: "baseline", gap: "10px" }}>
              <span style={{ fontSize: "17px", color: "#55575C", textDecoration: "line-through" }}>
                $9
              </span>
              <b className="disp" style={{ fontSize: "30px" }}>
                $6
              </b>
              <span style={{ fontSize: "14px", color: "#55575C" }}>
                /month · founding member price
              </span>
            </span>
            <span className="btn" style={{ background: "#0E0E0E", color: "#FFFFFF", alignSelf: "flex-start" }}>
              {live.community ? "See what's inside " : "Get the weekly email "}
              <span className="ar" aria-hidden="true">
                →
              </span>
            </span>
          </div>
        </div>
        {" "}
      </Link>
      {" "}
      <a href={live.store ? "/store" : offers.products[0].url} target={live.store ? undefined : "_blank"} rel={live.store ? undefined : "noopener"} className="pn" style={{ background: "#1C1D20", color: "#F4F4F1" }}>
        {" "}
        <div className="bg" data-picture-slot="" style={{ background: "#26272B" }} />
        {" "}
        <span data-clip-ok className="mono" style={{ color: "#C8F542" }}>
          04 · The Store
        </span>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span className="verb" style={{ color: "#F4F4F1" }}>
            Share
          </span>
          {" "}
          <div className="more">
            <p style={{ color: "#C9CAC4" }}>
              The systems I use in my own work, cleaned up so you can use them the same day. Instant download on Gumroad.
            </p>
            <span className="btn" style={{ background: "#C8F542", color: "#0E0E0E", alignSelf: "flex-start" }}>
              {"Browse the store "}
              <span className="ar" aria-hidden="true">
                ↗
              </span>
            </span>
          </div>
        </div>
        {" "}
      </a>
      {" "}
      <Link href={live.blog ? "/blog" : "#newsletter"} className="pn" style={{ background: "#FFFFFF", border: "1.5px solid #0E0E0E" }}>
        {" "}
        <div className="bg" data-picture-slot="" style={{ background: "#F7F7F4" }} />
        {" "}
        <span data-clip-ok className="mono" style={{ color: "#0E0E0E" }}>
          05 · {live.news ? "Blog & AI News" : "Blog"}
        </span>
        {" "}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span className="verb">
            Explain
          </span>
          {" "}
          <div className="more">
            <p>
              {live.news ? "What changed in AI this week and what it means for your work, written in plain words with every source linked." : "Guides, tutorials and tool comparisons that explain AI in plain words, with the sources linked."}
            </p>
            <span className="btn" style={{ background: "#0E0E0E", color: "#FFFFFF", alignSelf: "flex-start" }}>
              {live.blog ? "Start reading " : "Get the weekly email "}
              <span className="ar" aria-hidden="true">
                →
              </span>
            </span>
          </div>
        </div>
        {" "}
      </Link>
      {" "}
    </div>
  );
}
