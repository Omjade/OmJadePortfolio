import Link from "next/link";
import { site } from "@/lib/site";
import Div2 from "./Div2";

export default function Wrap() {
  return (
    <section className="wrap" style={{ paddingTop: "var(--sec-top)", paddingBottom: "var(--sec)", display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "flex-start" }}>
      {" "}
      <Div2 />
      {" "}
      <aside style={{ flex: "1 1 380px", minWidth: "0", display: "flex", flexDirection: "column", gap: "20px" }}>
        {" "}
        <div className="rise d1" style={{ background: "#0E0E0E", color: "#F4F4F1", borderRadius: "28px", padding: "30px", display: "flex", flexDirection: "column", gap: "6px" }}>
          {" "}
          <span className="mono" style={{ color: "#C8F542", paddingBottom: "8px" }}>
            For your business
          </span>
          {" "}
          <span className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em" }}>Need an AI system built?</span>
          <span style={{ fontSize: "15px", lineHeight: "1.6", color: "#C9CAC4" }}>
            Jade AI Labs has its own form. It asks the right questions, so the first reply is already useful.
          </span>
          <Link href="/labs/contact" style={{ fontWeight: "700", color: "#C8F542", paddingTop: "8px" }}>Contact Jade AI Labs →</Link>
          {" "}
        </div>
        {" "}
        <div className="rise d2" style={{ background: "#C8F542", borderRadius: "28px", padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}>
          {" "}
          <span className="mono" style={{ color: "#0E0E0E" }}>
            Quick question?
          </span>
          {" "}
          <span className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em" }}>
            DMs are open too
          </span>
          {" "}
          <span style={{ fontSize: "15px", lineHeight: "1.6" }}>
            Instagram is the fastest way to reach me for anything short.
          </span>
          {" "}
          <a href="https://ig.me/m/omjade_2854" target="_blank" rel="noopener noreferrer" style={{ fontWeight: "700" }}>
            Message @omjade_2854 ↗
          </a>
        </div>
        <div className="rise d2" style={{ background: "#F2F2EE", borderRadius: "28px", padding: "30px", display: "flex", flexDirection: "column", gap: "12px" }}>
          <span className="mono" style={{ color: "#0E0E0E" }}>Prefer email?</span>
          <span className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em" }}>Write to me directly</span>
          <a href={`mailto:${site.email}`} style={{ fontWeight: "700", overflowWrap: "anywhere" }}>{site.email}</a>
          {" "}
        </div>
        {" "}
        <div className="rise d2" style={{ display: "flex", flexDirection: "column", paddingTop: "8px" }}>
          {" "}
          <span className="mono" style={{ paddingBottom: "6px" }}>
            Good to know
          </span>
          {" "}
          <details>
            <summary>
              Do you take paid brand partnerships?
            </summary>
            <p>
              Yes, for AI and tech products I'd genuinely use. Every sponsored post is clearly labelled.
            </p>
          </details>
          {" "}
          <details>
            <summary>
              Can Jade AI Labs work with my company?
            </summary>
            <p>
              Yes. Pick "An AI project" above and describe the task you want automated. The first call is free.
            </p>
          </details>
          {" "}
          <details style={{ borderBottom: "1px solid #E6E6E3" }}>
            <summary>
              I bought something and need help
            </summary>
            <p>
              Choose "Community or store help" and include the email you used to buy. I'll sort it out.
            </p>
          </details>
          {" "}
        </div>
        {" "}
      </aside>
      {" "}
    </section>
  );
}
