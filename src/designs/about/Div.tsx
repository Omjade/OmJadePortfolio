import MaybeLink from "@/components/MaybeLink";
import TwoWays from "@/components/TwoWays";
import Link from "next/link";
import Pic from "@/components/Pic";
import BrandIcon from "@/components/BrandIcon";
import { socials } from "@/content/socials";


export default function Div() {
  return (
    <div style={{ fontFamily: "var(--f-sans)", color: "#0E0E0E" }}>
      {" "}
      {" "}
      <nav aria-label="Breadcrumb" className="wrap" style={{ fontSize: "13px", color: "#55575C", paddingTop: "8px" }}>
        <Link href="/" style={{ color: "#55575C" }}>
          Home
        </Link>
        {" / About"}
      </nav>
      {" "}
      <section className="wrap ab-hero">
        {" "}
        <div className="ab-txt">
          {" "}
          {" "}
          <h1 className="disp rise d1">
            Hi, I'm Om Jade.
          </h1>
          {" "}
          <p className="rise d2" style={{ margin: "0", fontSize: "22px", lineHeight: "1.5", fontWeight: "500", maxWidth: "760px" }}>
            I'm an Agentic AI Engineer and AI creator. I build AI agents and automations, and I explain artificial intelligence in plain words across Instagram, YouTube, LinkedIn, X and Facebook, with 20K+ views every month.
          </p>
          {" "}
          <p className="rise d3" style={{ margin: "0", fontSize: "18px", lineHeight: "1.65", color: "#3A3B3F", maxWidth: "760px" }}>
            Most people don't need another AI hype video. They need someone who has actually built the thing to tell them what works, what doesn't, and how to start today. That's the job I've given myself.
          </p>
          {" "}
          <div className="rise d3" style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <Link href="/#newsletter" className="btn" style={{ background: "#0E0E0E", color: "#FFFFFF" }}>
              Get the weekly email
            </Link>
            <Link href="/contact" className="btn" style={{ background: "#FFFFFF", color: "#0E0E0E", border: "1.5px solid #0E0E0E" }}>
              Work with me
            </Link>
          </div>
          {" "}
        </div>
        {" "}
        <TwoWays from="about" className="ab-two rise d3" />
        <div className="rise d2 ab-pic">
          {" "}
          <div style={{ borderRadius: "32px", overflow: "hidden", aspectRatio: "4 / 5" }}>
            <div data-picture-slot="" className="slot" style={{ width: "100%", height: "100%", background: "#F2F2EE", color: "#55575C", overflow: "hidden", padding: "0" }}>
              <Pic src="/images/om-jade-portrait.jpg" alt="Om Jade" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 22%", display: "block" }} preload />
            </div>
          </div>
          {" "}
          <span style={{ position: "absolute", left: "-14px", top: "28px", background: "#C8F542", fontFamily: "var(--f-tight)", fontWeight: "800", fontSize: "15px", padding: "10px 16px", borderRadius: "999px" }}>
            Agentic AI Engineer
          </span>
          {" "}
          <span style={{ position: "absolute", right: "-14px", bottom: "36px", background: "#0E0E0E", color: "#F4F4F1", fontFamily: "var(--f-tight)", fontWeight: "800", fontSize: "15px", padding: "10px 16px", borderRadius: "999px" }}>
            AI & tech creator
          </span>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <section style={{ background: "#F7F7F4", padding: "var(--sec) 0" }}>
        {" "}
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "64px" }}>
          {" "}
          <div className="reveal" style={{ flex: "1 1 320px", display: "flex", flexDirection: "column", gap: "14px" }}>
            <span className="mono">
              Quick facts
            </span>
            <h2 className="disp big-h" style={{ fontSize: "48px", lineHeight: "1.02" }}>
              The short version
            </h2>
            <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.6", color: "#55575C" }}>
              Everything you'd want to know in 30 seconds.
            </p>
          </div>
          {" "}
          <dl className="reveal" style={{ flex: "2 1 560px", margin: "0" }}>
            <div className="row">
              <dt>
                Name
              </dt>
              <dd>
                Om Jade
              </dd>
            </div>
            <div className="row">
              <dt>
                What I do
              </dt>
              <dd>
                Agentic AI Engineer and AI & tech creator
              </dd>
            </div>
            <div className="row">
              <dt>
                I build
              </dt>
              <dd>
                AI agents, automations and apps powered by large language models
              </dd>
            </div>
            <div className="row">
              <dt>
                I teach
              </dt>
              <dd>
                What's new in AI, how it works behind the scenes, and the tools worth using
              </dd>
            </div>
            <div className="row">
              <dt>
                Founder of
              </dt>
              <dd>
                <MaybeLink section="community" href="/community" style={{ textDecoration: "underline" }}>
                  Modern AI Society
                </MaybeLink>
                {" and "}
                <MaybeLink section="labs" href="/labs" style={{ textDecoration: "underline" }}>
                  Jade AI Labs
                </MaybeLink>
              </dd>
            </div>
            <div className="row">
              <dt>
                Education
              </dt>
              <dd>
                B.Tech in Artificial Intelligence and Data Science
              </dd>
            </div>
            <div className="row" style={{ borderBottom: "1px solid #E6E6E3" }}>
              <dt>
                Find me
              </dt>
              <dd className="ab-soc">
                {socials.map((s) => (
                  <a key={s.brand} href={s.href} target="_blank" rel="noopener noreferrer me" aria-label={`${s.name}: ${s.handle}`}>
                    <BrandIcon name={s.brand} size={18} />
                    {s.handle}
                  </a>
                ))}
              </dd>
            </div>
          </dl>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <section className="wrap" style={{ paddingTop: "var(--sec)", paddingBottom: "var(--sec)", display: "flex", flexDirection: "column", gap: "40px" }}>
        {" "}
        <div className="reveal" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <span className="mono">
            What I believe
          </span>
          <h2 className="disp big-h" style={{ fontSize: "52px", lineHeight: "1" }}>
            Three rules I work by
          </h2>
        </div>
        {" "}
        <div className="reveal" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
          {" "}
          <div className="belief" style={{ background: "#0E0E0E", color: "#F4F4F1" }}>
            <span className="disp" style={{ fontSize: "56px", color: "#C8F542" }}>
              01
            </span>
            <span className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em" }}>
              AI should do work, not just talk.
            </span>
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#A3A6AD" }}>
              The exciting part isn't a clever chatbot. It's an agent that books the meeting, answers the customer and updates the sheet while you sleep.
            </span>
          </div>
          {" "}
          <div className="belief" style={{ background: "#C8F542" }}>
            <span className="disp" style={{ fontSize: "56px" }}>
              02
            </span>
            <span className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em" }}>
              If it can't be explained simply, I haven't understood it yet.
            </span>
            <span style={{ fontSize: "16px", lineHeight: "1.6" }}>
              Every video and post has to make sense to someone who has never written a line of code.
            </span>
          </div>
          {" "}
          <div className="belief" style={{ background: "#F2F2EE" }}>
            <span className="disp" style={{ fontSize: "56px" }}>
              03
            </span>
            <span className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em" }}>
              Give first. Then give more.
            </span>
            <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#3A3B3F" }}>
              Most of what I make is free: the guides, the videos, the weekly email. Paid things exist for people who want to go further, faster.
            </span>
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <section style={{ background: "#0E0E0E", color: "#F4F4F1", padding: "var(--sec) 0" }}>
        {" "}
        <div className="wrap" style={{ display: "flex", flexDirection: "column", gap: "48px" }}>
          {" "}
          <div className="reveal" style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "16px" }}>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              <span className="mono" style={{ color: "#C8F542" }}>
                Behind the scenes
              </span>
              <h2 className="disp big-h" style={{ fontSize: "52px", lineHeight: "1", color: "#F4F4F1" }}>
                Where the work happens
              </h2>
            </div>
            <p style={{ margin: "0", maxWidth: "380px", fontSize: "16px", lineHeight: "1.6", color: "#A3A6AD" }}>
              Talks, demos and project days. Real rooms, real people.
            </p>
          </div>
          {" "}
          <div className="reveal" style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "16px" }}>
            {" "}
            <div className="g" style={{ gridRow: "span 2", position: "relative", minHeight: "100%" }}>
              <Pic src="/images/om-jade-beyond-5.jpg" alt="Om Jade presenting a project" loading="lazy" sizes="(max-width: 700px) 60vw, 420px" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block", position: "absolute", inset: 0 }} />
            </div>
            {" "}
            <div className="g" style={{ aspectRatio: "4 / 3" }}>
              <Pic src="/images/om-jade-beyond-4.jpg" alt="Om Jade speaking on stage" loading="lazy" sizes="(max-width: 700px) 60vw, 420px" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "70% center", display: "block" }} />
            </div>
            {" "}
            <div className="g" style={{ aspectRatio: "4 / 3" }}>
              <Pic src="/images/om-jade-beyond-8.jpg" alt="Om Jade showing a project on a laptop" loading="lazy" sizes="(max-width: 700px) 60vw, 420px" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }} />
            </div>
            {" "}
            <div className="g" style={{ gridColumn: "span 2", aspectRatio: "16 / 6" }}>
              <Pic src="/images/om-jade-beyond-10.jpg" alt="An award presentation on stage" loading="lazy" sizes="(max-width: 700px) 60vw, 420px" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 62%", display: "block" }} />
            </div>
            {" "}
          </div>
          {" "}
          <div className="reveal" style={{ display: "flex", flexDirection: "column" }}>
            {" "}
            <span className="mono" style={{ color: "#8A8C92", paddingBottom: "14px" }}>
              What I'm building right now
            </span>
            {" "}
            <MaybeLink section="community" fallback="/#newsletter" href="/community" className="proj">
              <span className="disp" style={{ fontSize: "26px", flex: "1 1 260px", letterSpacing: "-.02em" }}>
                Modern AI Society
              </span>
              <span style={{ flex: "2 1 360px", fontSize: "15px", color: "#A3A6AD" }}>
                A community for people learning AI by building with it.
              </span>
              <span aria-hidden="true">
                →
              </span>
            </MaybeLink>
            {" "}
            <MaybeLink section="labs" fallback="/contact?topic=ai-project" href="/labs" className="proj">
              <span className="disp" style={{ fontSize: "26px", flex: "1 1 260px", letterSpacing: "-.02em" }}>
                Jade AI Labs
              </span>
              <span style={{ flex: "2 1 360px", fontSize: "15px", color: "#A3A6AD" }}>
                AI agents and automations built for businesses.
              </span>
              <span aria-hidden="true">
                →
              </span>
            </MaybeLink>
            {" "}
            <Link href="/#newsletter" className="proj" style={{ borderBottom: "1px solid #2A2B2E" }}>
              <span className="disp" style={{ fontSize: "26px", flex: "1 1 260px", letterSpacing: "-.02em" }}>
                The Om Jade Weekly
              </span>
              <span style={{ flex: "2 1 360px", fontSize: "15px", color: "#A3A6AD" }}>
                One email a week with only the AI that matters.
              </span>
              <span aria-hidden="true">
                →
              </span>
            </Link>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <section className="wrap" style={{ paddingTop: "var(--sec)", paddingBottom: "var(--sec)", display: "flex", flexWrap: "wrap", gap: "24px" }}>
        {" "}
        <Link href="/contact" className="reveal belief" style={{ flex: "1 1 420px", background: "#C8F542" }}>
          <span className="mono" style={{ color: "#0E0E0E" }}>
            Brands, podcasts, events
          </span>
          <span className="disp" style={{ fontSize: "34px", letterSpacing: "-.02em" }}>
            Let's make something together
          </span>
          <span style={{ fontSize: "16px", lineHeight: "1.6" }}>
            Partnerships, collaborations, talks and podcast invites. Tell me what you have in mind.
          </span>
          <span style={{ fontWeight: "700" }}>
            Get in touch →
          </span>
        </Link>
        {" "}
        <Link href="/portfolio" className="reveal belief" style={{ flex: "1 1 420px", background: "#F2F2EE" }}>
          <span className="mono">
            Hiring or curious about my work?
          </span>
          <span className="disp" style={{ fontSize: "34px", letterSpacing: "-.02em" }}>
            See my portfolio
          </span>
          <span style={{ fontSize: "16px", lineHeight: "1.6", color: "#3A3B3F" }}>
            Projects, experience and the AI systems I've built, in detail.
          </span>
          <span style={{ fontWeight: "700" }}>
            View portfolio →
          </span>
        </Link>
        {" "}
      </section>
      {" "}
      {" "}
    </div>
  );
}
