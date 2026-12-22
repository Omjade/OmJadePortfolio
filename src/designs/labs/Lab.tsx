import StartWhenLoaded from "@/components/labs/StartWhenLoaded";
import Link from "next/link";
import { LabsFooter, LabsHeader } from "@/components/labs/LabsKit";
import Hero from "./Hero";
import Section from "./Section";
import Section2 from "./Section2";
import Library from "./Library";
import Paper from "./Paper";

export default function Lab() {
  return (
    <div className="lab">
      {" "}
      <StartWhenLoaded />
      <LabsHeader />
      <main id="main">
      {" "}
      <Hero />
      {" "}
      <Section />
      {" "}
      <Section2 />
      {" "}
      <Library />
      {" "}
      <section style={{ borderTop: "1px solid #152620", padding: "var(--sec) 0" }}>
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "40px" }}>
          {" "}
          <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "20px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <span className="mono">
                How we work
              </span>
              <h2 className="disp big" style={{ fontSize: "56px", lineHeight: "1" }}>
                From first call to a running agent
                <br />
                {"in about "}
                <span className="lime">
                  six weeks.
                </span>
              </h2>
            </div>
          </div>
          {" "}
          <div className="pipe-wrap reveal">
            {" "}
            <div className="pcard">
              <span className="wk">
                WEEK 0
              </span>
              <span className="disp" style={{ fontSize: "28px" }}>
                AI audit
              </span>
              <div className="bar">
                <i style={{ "--d": "0s" }} />
              </div>
              <span className="mono" style={{ color: "#6FDCAE" }}>
                → written plan + fixed quote
              </span>
            </div>
            {" "}
            <div className="pcard">
              <span className="wk">
                WEEKS 1 TO 2
              </span>
              <span className="disp" style={{ fontSize: "28px" }}>
                Prototype
              </span>
              <div className="bar">
                <i style={{ "--d": ".6s" }} />
              </div>
              <span className="mono" style={{ color: "#6FDCAE" }}>
                → demo you can try
              </span>
            </div>
            {" "}
            <div className="pcard">
              <span className="wk">
                WEEKS 3 TO 6
              </span>
              <span className="disp" style={{ fontSize: "28px" }}>
                Build and launch
              </span>
              <div className="bar">
                <i style={{ "--d": "1.2s" }} />
              </div>
              <span className="mono" style={{ color: "#6FDCAE" }}>
                → live in production
              </span>
            </div>
            {" "}
            <div className="pcard">
              <span className="wk">
                MONTHLY
              </span>
              <span className="disp" style={{ fontSize: "28px" }}>
                Run and improve
              </span>
              <div className="bar">
                <i style={{ "--d": "1.8s" }} />
              </div>
              <span className="mono" style={{ color: "#6FDCAE" }}>
                → monthly report
              </span>
            </div>
            {" "}
          </div>
        </div>
      </section>
      {" "}
      <Paper />
      {" "}
      
      {" "}
      <section className="wrap reveal" style={{ paddingBottom: "var(--sec)" }}>
        <div className="trust">
          {" "}
          <div>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z" />
              <path d="M9 12l2 2 4-4" />
            </svg>
            <b className="disp" style={{ fontSize: "20px" }}>
              You own it
            </b>
            <span style={{ fontSize: "14px", color: "#8DA098", lineHeight: "1.5" }}>
              Code, prompts and data stay in your accounts.
            </span>
          </div>
          {" "}
          <div>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="10" width="16" height="10" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
            <b className="disp" style={{ fontSize: "20px" }}>
              NDA by default
            </b>
            <span style={{ fontSize: "14px", color: "#8DA098", lineHeight: "1.5" }}>
              Least access for every tool we connect.
            </span>
          </div>
          {" "}
          <div>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6" />
            </svg>
            <b className="disp" style={{ fontSize: "20px" }}>
              Human in the loop
            </b>
            <span style={{ fontSize: "14px", color: "#8DA098", lineHeight: "1.5" }}>
              Risky actions wait for a person's approval.
            </span>
          </div>
          {" "}
          <div>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 12h4l3-8 4 16 3-8h4" />
            </svg>
            <b className="disp" style={{ fontSize: "20px" }}>
              Monitored
            </b>
            <span style={{ fontSize: "14px", color: "#8DA098", lineHeight: "1.5" }}>
              Every run logged, every failure flagged.
            </span>
          </div>
          {" "}
        </div>
      </section>
      {" "}
      <section className="wrap" style={{ paddingTop: "var(--sec)", paddingBottom: "var(--sec)", display: "flex", flexWrap: "wrap", gap: "48px" }}>
        {" "}
        <div className="reveal" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <span className="mono">
            Questions buyers ask
          </span>
          <h2 className="disp big" style={{ fontSize: "52px", lineHeight: "1" }}>
            Straight answers
          </h2>
        </div>
        {" "}
        <div className="reveal" style={{ flex: "2 1 600px", minWidth: "0" }}>
          <details className="qa" open>
            <summary>
              What does an AI agency do?
              <b aria-hidden="true">
                +
              </b>
            </summary>
            <p>
              An AI agency designs, builds and runs AI systems for other businesses. At Jade AI Labs that means AI agents, workflow automation, AI consulting, custom software and AI content systems, plus the support to keep them working.
            </p>
          </details>
          <details className="qa">
            <summary>
              Can you build something that isn't listed here?
              <b aria-hidden="true">
                +
              </b>
            </summary>
            <p>
              Yes. What you see here are examples, not limits. Tell us your use case, and we plan, design, build, connect, launch and support what it needs, end to end. If AI is the wrong answer, we say so.
            </p>
          </details>
          <details className="qa">
            <summary>
              How much does an AI agent cost?
              <b aria-hidden="true">
                +
              </b>
            </summary>
            <p>
              It depends on how many tools it connects to and how much it does on its own. A single-channel agent costs least; multi-system agents cost more. After the free audit you get a fixed quote.
            </p>
          </details>
          <details className="qa">
            <summary>
              Is my customer data safe?
              <b aria-hidden="true">
                +
              </b>
            </summary>
            <p>
              We sign an NDA by default, give each tool the least access it needs, and you own the code and data. Risky actions need a person's approval.
            </p>
          </details>
          <details className="qa">
            <summary>
              What happens when the AI doesn't know the answer?
              <b aria-hidden="true">
                +
              </b>
            </summary>
            <p>
              It says so and hands the conversation to your team with the full context.
            </p>
          </details>
          <div style={{ borderTop: "1px solid #1F342C" }} />
        </div>
        {" "}
      </section>
      {" "}
      <section id="book" className="wrap reveal" style={{ paddingTop: "0", paddingBottom: "var(--sec)" }}>
        <div className="cta">
          <div className="ring" aria-hidden="true" />
          {" "}
          <div style={{ maxWidth: "640px", display: "flex", flexDirection: "column", gap: "18px", position: "relative" }}>
            <span className="mono" style={{ color: "#9FE3C4" }}>
              Free AI audit
            </span>
            <h2 className="disp big" style={{ fontSize: "64px", lineHeight: ".98" }}>
              Tell us what eats your team's time.
            </h2>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.6" }}>
              Or bring a custom request. In 30 minutes we work out what to build first. You leave with a written plan, whether you hire us or not.
            </p>
          </div>
          {" "}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px", position: "relative" }}>
            <Link href="/labs/book" className="btn b-ink" style={{ minHeight: "58px", fontSize: "16px" }}>
              {"Book a free AI audit "}
              <span className="ar" aria-hidden="true">
                →
              </span>
            </Link>
            <span style={{ fontSize: "13px", textAlign: "center" }}>
              30 minutes · no slides · a written plan after
            </span>
          </div>
          {" "}
        </div>
      </section>
      </main>
      <LabsFooter />
      {" "}
    </div>
  );
}
