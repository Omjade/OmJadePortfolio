import Pic from "@/components/Pic";
import Link from "next/link";
import Do from "./Do";
import Channels from "./Channels";
import Section from "./Section";
import SubscribeForm from "@/components/forms/SubscribeForm";
import { live } from "@/lib/sections";

export default function Div() {
  return (
    <div style={{ fontFamily: "var(--f-sans)", color: "#0E0E0E" }}>
      {" "}
      {" "}
      <section className="wrap" style={{ paddingTop: "36px", paddingBottom: "104px", display: "flex", flexWrap: "wrap", gap: "56px", alignItems: "center" }}>
        {" "}
        <div style={{ flex: "1 1 620px", minWidth: "0", display: "flex", flexDirection: "column", gap: "26px" }}>
          {" "}
          <span className="mono rise d1" style={{ color: "#0E0E0E" }}>
            Real AI, built and explained
          </span>
          {" "}
          <h1 className="disp hero-h rise d1" style={{ fontSize: "108px", lineHeight: ".95" }}>
            Hi, I'm
            <br />
            <span className="hl">
              Om Jade.
            </span>
          </h1>
          {" "}
          <div className="rise d2" style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "580px" }}>
            {" "}
            <p className="sr">
              Om Jade is an Agentic AI Engineer, an AI and tech creator, the founder of Jade AI Labs and the host of Modern AI Society.
            </p>
            {" "}
            <div className="roles" aria-hidden="true">
              <span>
                {"An "}
                <b>
                  Agentic AI Engineer
                </b>
              </span>
              <span>
                {"An "}
                <b>
                  AI & tech creator
                </b>
              </span>
              <span>
                {"Founder of "}
                <b>
                  Jade AI Labs
                </b>
              </span>
              <span>
                {"Host of "}
                <b>
                  Modern AI Society
                </b>
              </span>
            </div>
            {" "}
            <div className="scan" aria-hidden="true" />
            {" "}
          </div>
          {" "}
          <p className="rise d3" style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", color: "#3A3B3F", maxWidth: "560px" }}>
            I work across generative AI, machine learning and data science, building agents and automations that do real work. Then I break down what's happening in AI so anyone can use it.
          </p>
          {" "}
          <SubscribeForm list="weekly" source="home-hero" className="rise d4" style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "560px" }}>
            {" "}
            <div style={{ display: "flex", flexWrap: "wrap", border: "1.5px solid #0E0E0E", borderRadius: "30px", padding: "5px", gap: "6px", background: "#FFFFFF" }}>
              <label htmlFor="hero-email" className="sr">
                Email address
              </label>
              <input id="hero-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" style={{ flex: "1 1 200px", minWidth: "0", minHeight: "46px", border: "0", padding: "0 16px", font: "16px var(--f-sans)", background: "transparent" }} />
              <button type="submit" className="btn" style={{ background: "#0E0E0E", color: "#FFFFFF", minHeight: "46px" }}>
                {"Get the free AI starter kit "}
                <span className="ar" aria-hidden="true">
                  →
                </span>
              </button>
            </div>
            {" "}
            <span style={{ fontSize: "13px", color: "#55575C" }}>
              Free courses, my go-to tools and the weekly email. Unsubscribe in one click.
            </span>
            {" "}
          </SubscribeForm>
          {" "}
        </div>
        {" "}
        <div className="hero-pic rise d3" style={{ flex: "1 1 400px", minWidth: "0", position: "relative", height: "620px" }}>
          {" "}
          <div style={{ position: "absolute", left: "12%", right: "0", top: "40px", bottom: "0", borderRadius: "999px 999px 36px 36px", background: "#C8F542" }} aria-hidden="true" />
          {" "}
          <div className="arch" style={{ position: "absolute", left: "4%", right: "8%", top: "0", bottom: "24px", borderRadius: "999px 999px 36px 36px", overflow: "hidden" }}>
            <div data-picture-slot="" className="slot" style={{ width: "100%", height: "100%", background: "#1C1D20", color: "#A3A6AD", overflow: "hidden", padding: "0" }}>
              <Pic src="/images/om-jade-portrait.jpg" alt="Om Jade" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 22%", display: "block" }} preload />
            </div>
          </div>
          {" "}
          <span className="stk" style={{ left: "-6%", top: "110px", background: "#0E0E0E", color: "#C8F542", rotate: "-7deg" }}>
            Agentic AI
          </span>
          {" "}
          <span className="stk" style={{ right: "-3%", top: "60px", background: "#FFFFFF", border: "1.5px solid #0E0E0E", rotate: "6deg", animationDelay: "-1.5s" }}>
            Generative AI
          </span>
          {" "}
          <span className="stk" style={{ left: "-4%", top: "330px", background: "#FFFFFF", border: "1.5px solid #0E0E0E", rotate: "4deg", animationDelay: "-3s" }}>
            Machine learning
          </span>
          {" "}
          <span className="stk" style={{ right: "-1%", top: "410px", background: "#0E0E0E", color: "#F4F4F1", rotate: "-5deg", animationDelay: "-4.5s" }}>
            Data science
          </span>
          {" "}
          <div className="stk views" style={{ left: "22%", bottom: "0", background: "#FFFFFF", border: "1.5px solid #0E0E0E", rotate: "-2deg", animationDelay: "-2.2s", display: "flex", alignItems: "baseline", gap: "8px", padding: "12px 20px" }}>
            <b className="disp" style={{ fontSize: "24px" }}>
              20K+
            </b>
            <span style={{ fontFamily: "var(--f-sans)", fontWeight: "600", fontSize: "13px" }}>
              monthly views across platforms
            </span>
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <Do />
      {" "}
      <Channels />
      {" "}
      {(live.blog || live.news) && <Section />}
      {" "}
      {live.free && (
      <section id="free" style={{ background: "#0E0E0E", color: "#F4F4F1", padding: "112px 0", overflow: "hidden" }}>
        {" "}
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center" }}>
          {" "}
          <div className="covers reveal" style={{ flex: "1 1 440px", minWidth: "0", position: "relative", height: "460px" }} aria-hidden="true">
            {" "}
            <div className="cov cv1" style={{ left: "2%", top: "60px", rotate: "-10deg" }}>
              <div data-picture-slot="" className="slot" style={{ width: "100%", height: "100%", background: "#26272B", color: "#A3A6AD" }}>
                Guide cover
              </div>
            </div>
            {" "}
            <div className="cov cv3" style={{ right: "2%", top: "60px", rotate: "10deg" }}>
              <div data-picture-slot="" className="slot" style={{ width: "100%", height: "100%", background: "#3A3B3F", color: "#C9CAC4" }}>
                Guide cover
              </div>
            </div>
            {" "}
            <div className="cov" style={{ left: "24%", top: "10px", zIndex: "2", boxShadow: "0 30px 60px rgba(0,0,0,.55)" }}>
              <div data-picture-slot="" className="slot" style={{ width: "100%", height: "100%", background: "#C8F542", color: "#0E0E0E" }}>
                Newest guide cover
              </div>
            </div>
            {" "}
          </div>
          {" "}
          <div className="reveal" style={{ flex: "1 1 460px", minWidth: "0", display: "flex", flexDirection: "column", gap: "24px" }}>
            {" "}
            <span className="mono" style={{ color: "#C8F542" }}>
              04 · Free, always
            </span>
            {" "}
            <h2 className="disp big-h" style={{ fontSize: "60px", lineHeight: "1", color: "#F4F4F1" }}>
              The guides I wish someone had given me.
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#A3A6AD" }}>
              Every link checked by hand. No paywall, just your email so I can send it over.
            </p>
            {" "}
            <ol style={{ margin: "0", padding: "0", listStyle: "none" }}>
              <li style={{ borderTop: "1px solid #2A2B2E" }}>
                <a href="#" style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "baseline", padding: "18px 0", color: "#F4F4F1" }}>
                  <span style={{ fontFamily: "var(--f-tight)", fontWeight: "600", fontSize: "20px" }}>
                    20 free AI courses that give you a certificate
                  </span>
                  <span style={{ color: "#C8F542", fontWeight: "600", flex: "none" }}>
                    Get it ↓
                  </span>
                </a>
              </li>
              <li style={{ borderTop: "1px solid #2A2B2E" }}>
                <a href="#" style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "baseline", padding: "18px 0", color: "#F4F4F1" }}>
                  <span style={{ fontFamily: "var(--f-tight)", fontWeight: "600", fontSize: "20px" }}>
                    3 free GitHub repos that make your AI coding agent smarter
                  </span>
                  <span style={{ color: "#C8F542", fontWeight: "600", flex: "none" }}>
                    Get it ↓
                  </span>
                </a>
              </li>
              <li style={{ borderTop: "1px solid #2A2B2E", borderBottom: "1px solid #2A2B2E" }}>
                <a href="#" style={{ display: "flex", justifyContent: "space-between", gap: "16px", alignItems: "baseline", padding: "18px 0", color: "#F4F4F1" }}>
                  <span style={{ fontFamily: "var(--f-tight)", fontWeight: "600", fontSize: "20px" }}>
                    Every free guide, in one place
                  </span>
                  <span style={{ color: "#C8F542", fontWeight: "600", flex: "none" }}>
                    Browse →
                  </span>
                </a>
              </li>
            </ol>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      )}
      {" "}
      <section id="newsletter" style={{ background: "#C8F542", padding: "104px 0" }}>
        {" "}
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", gap: "64px", alignItems: "center" }}>
          {" "}
          <div className="reveal" style={{ flex: "1 1 560px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
            {" "}
            <span className="mono" style={{ color: "#0E0E0E" }}>
              {live.free ? "05" : "04"} · The Om Jade Weekly
            </span>
            {" "}
            <h2 className="disp big-h" style={{ fontSize: "72px", lineHeight: ".96" }}>
              Your AI week,
              <br />
              in five minutes.
            </h2>
            {" "}
            <p style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", maxWidth: "520px" }}>
              What happened, what's worth trying, and one small thing you can build. Written by a person, for people who are busy.
            </p>
            {" "}
            <SubscribeForm list="weekly" source="home-newsletter" style={{ display: "flex", flexWrap: "wrap", gap: "10px", maxWidth: "560px" }}>
              <label htmlFor="nl-email" className="sr">
                Email address
              </label>
              <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" style={{ flex: "1 1 240px", minWidth: "0", minHeight: "56px", border: "1.5px solid #0E0E0E", borderRadius: "999px", padding: "0 20px", font: "16px var(--f-sans)", background: "#FFFFFF", boxSizing: "border-box" }} />
              <button type="submit" className="btn" style={{ background: "#0E0E0E", color: "#FFFFFF", minHeight: "56px" }}>
                {"Send me the next one "}
                <span className="ar" aria-hidden="true">
                  →
                </span>
              </button>
            </SubscribeForm>
            {" "}
          </div>
          {" "}
          <div className="reveal" style={{ flex: "0 1 380px", minWidth: "0" }}>
            {" "}
            <div className="rcpt">
              {" "}
              <div style={{ textAlign: "center", fontWeight: "600", letterSpacing: ".1em" }}>
                THE OM JADE WEEKLY
              </div>
              {" "}
              <div style={{ textAlign: "center", color: "#55575C", paddingBottom: "14px" }}>
                ISSUE PREVIEW
              </div>
              {" "}
              <div className="rrow">
                <span>
                  01 THE STORY
                </span>
                <span>
                  2 MIN
                </span>
              </div>
              {" "}
              <div style={{ padding: "0 0 8px", color: "#3A3B3F" }}>
                AI that can use your computer
              </div>
              {" "}
              <div className="rrow">
                <span>
                  02 THE TOOL
                </span>
                <span>
                  1 MIN
                </span>
              </div>
              {" "}
              <div style={{ padding: "0 0 8px", color: "#3A3B3F" }}>
                One free app worth trying
              </div>
              {" "}
              <div className="rrow">
                <span>
                  03 THE BUILD
                </span>
                <span>
                  2 MIN
                </span>
              </div>
              {" "}
              <div style={{ padding: "0 0 8px", color: "#3A3B3F" }}>
                Automate one boring task
              </div>
              {" "}
              <div className="rrow" style={{ fontWeight: "600" }}>
                <span>
                  TOTAL
                </span>
                <span>
                  5 MIN
                </span>
              </div>
              {" "}
              <div style={{ textAlign: "center", paddingTop: "14px", color: "#55575C" }}>
                NO SPAM · LEAVE ANYTIME
              </div>
              {" "}
            </div>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <section className="wrap" style={{ paddingTop: "112px", paddingBottom: "72px", display: "flex", flexWrap: "wrap", gap: "48px 72px" }}>
        {" "}
        <div className="reveal" style={{ flex: "1 1 420px", minWidth: "0", display: "flex", flexDirection: "column", gap: "22px" }}>
          {" "}
          <span className="mono">
            {live.free ? "06" : "05"} · Get in touch
          </span>
          {" "}
          <h2 className="disp big-h" style={{ fontSize: "72px", lineHeight: ".95" }}>
            Got an idea?
            <br />
            Let's talk.
          </h2>
          {" "}
          <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.6", color: "#3A3B3F", maxWidth: "420px" }}>
            I read every message myself and reply within two working days.
          </p>
          {" "}
          <Link href="/contact" className="mail" style={{ alignSelf: "flex-start" }}>
            omjade2854@gmail.com
          </Link>
          {" "}
        </div>
        {" "}
        <div className="reveal" style={{ flex: "1 1 520px", minWidth: "0" }}>
          {" "}
          <Link href="/contact?topic=brand" className="route">
            <span className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em" }}>
              I'm a brand
            </span>
            <span className="rd" style={{ fontSize: "15px", color: "#55575C" }}>
              Sponsored videos, reviews and launches
            </span>
            <span className="ra" aria-hidden="true">
              →
            </span>
          </Link>
          {" "}
          <Link href={live.labs ? "/labs" : "/contact?topic=ai-project"} className="route">
            <span className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em" }}>
              I run a business
            </span>
            <span className="rd" style={{ fontSize: "15px", color: "#55575C" }}>
              An agent or automation built by Jade AI Labs
            </span>
            <span className="ra" aria-hidden="true">
              →
            </span>
          </Link>
          {" "}
          <Link href="/contact?topic=speaking" className="route">
            <span className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em" }}>
              I host events
            </span>
            <span className="rd" style={{ fontSize: "15px", color: "#55575C" }}>
              Talks, workshops, podcasts and panels
            </span>
            <span className="ra" aria-hidden="true">
              →
            </span>
          </Link>
          {" "}
          <Link href="/contact" className="route" style={{ borderBottom: "1px solid #0E0E0E" }}>
            <span className="disp" style={{ fontSize: "26px", letterSpacing: "-.02em" }}>
              Just saying hi
            </span>
            <span className="rd" style={{ fontSize: "15px", color: "#55575C" }}>
              Feedback, questions or a topic you want covered
            </span>
            <span className="ra" aria-hidden="true">
              →
            </span>
          </Link>
          {" "}
        </div>
        {" "}
      </section>
      {" "}
      <section className="wrap" style={{ paddingTop: "40px", paddingBottom: "104px", display: "flex", flexWrap: "wrap", gap: "48px" }}>
        {" "}
        <div className="reveal" style={{ flex: "1 1 300px", display: "flex", flexDirection: "column", gap: "14px" }}>
          <span className="mono">
            Quick answers
          </span>
          <h2 className="disp big-h" style={{ fontSize: "52px", lineHeight: "1" }}>
            Good to know
          </h2>
        </div>
        {" "}
        <div className="reveal" style={{ flex: "2 1 600px", minWidth: "0" }}>
          {" "}
          <details className="qa" open>
            <summary>
              Who is Om Jade?
              <b aria-hidden="true">
                +
              </b>
            </summary>
            <p>
              Om Jade is an Agentic AI Engineer and AI creator who works across generative AI, machine learning and data science. He founded Jade AI Labs, hosts the Modern AI Society community, and explains AI on Instagram, YouTube, LinkedIn, X and Facebook.
            </p>
          </details>
          {" "}
          <details className="qa">
            <summary>
              I'm new to AI. Where should I start?
              <b aria-hidden="true">
                +
              </b>
            </summary>
            <p>
              Grab the free AI starter kit and the weekly email. When you're ready to build with others, Modern AI Society is the next step.
            </p>
          </details>
          {" "}
          <details className="qa">
            <summary>
              Can Jade AI Labs build something for my business?
              <b aria-hidden="true">
                +
              </b>
            </summary>
            <p>
              Yes. Jade AI Labs builds AI agents, automations and websites for businesses of any size. The first call is free.
            </p>
          </details>
          {" "}
          <details className="qa" style={{ borderBottom: "1px solid #0E0E0E" }}>
            <summary>
              Do you work with brands?
              <b aria-hidden="true">
                +
              </b>
            </summary>
            <p>
              Yes, with AI and tech products I'd genuinely use. Every partnership is clearly labelled.
            </p>
          </details>
          {" "}
        </div>
        {" "}
      </section>
      {" "}

      {" "}
    </div>
  );
}
