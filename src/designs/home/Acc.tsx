"use client";

import { useState, type MouseEvent } from "react";
import { live } from "@/lib/sections";
import Link from "next/link";
import { ChatArt, CoversArt, LessonArt, PackArt, PanelTop, ReadArt } from "./PanelArt";

// On phones and touch screens a tap opens a closed panel; a tap on the open one follows its link.
// With a mouse the panels open on hover (home.css), and every click follows the link.
export default function Acc() {
  const [open, setOpen] = useState(0);
  const panel = (i: number) => ({
    className: `pn${open === i ? " on" : ""}`,
    onClick: (e: MouseEvent<HTMLAnchorElement>) => {
      if (open === i || !matchMedia("(max-width: 900px), (hover: none)").matches) return;
      e.preventDefault();
      setOpen(i);
      const el = e.currentTarget;
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      // the panel above has just closed, so bring this one back under the finger
      setTimeout(() => { if (el.getBoundingClientRect().top < 12) window.scrollBy({ top: el.getBoundingClientRect().top - 16, behavior: calm ? "auto" : "smooth" }); }, calm ? 0 : 640);
    },
  });
  return (
    <div className="acc reveal">
      {" "}
      <Link href={live.labs ? "/labs" : "/contact?topic=ai-project"} {...panel(0)} style={{ background: "#0E0E0E", color: "#F4F4F1" }}>
        {" "}
        <ChatArt />
        {" "}
        <PanelTop n="01" label="Jade AI Labs" icon="build" color="#C8F542" />
        {" "}
        <div className="pt">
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
      <a href="#channels" {...panel(1)} style={{ background: "#C8F542" }}>
        {" "}
        <CoversArt src={["/videos/reels/free-ai-certificates.jpg", "/videos/reels/github-repos-for-agents.jpg"]} />
        {" "}
        <PanelTop n="02" label="Content" icon="create" color="#0E0E0E" />
        {" "}
        <div className="pt">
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
      <Link href={live.community ? "/community" : "#newsletter"} {...panel(2)} style={{ background: "#F2F2EE" }}>
        {" "}
        <LessonArt />
        {" "}
        <PanelTop n="03" label="Modern AI Society" icon="teach" color="#0E0E0E" />
        {" "}
        <div className="pt">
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
      <Link href="/store" {...panel(3)} style={{ background: "#1C1D20", color: "#F4F4F1" }}>
        {" "}
        <PackArt src={["/images/claude-pack-cover-wide.jpg", "/images/claude-pack-styles.jpg"]} />
        {" "}
        <PanelTop n="04" label="The Store" icon="share" color="#C8F542" />
        {" "}
        <div className="pt">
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
      </Link>
      {" "}
      <Link href={live.blog ? "/blog" : "#newsletter"} {...panel(4)} style={{ background: "#FFFFFF", border: "1.5px solid #0E0E0E" }}>
        {" "}
        <ReadArt src="/images/post-astra-vs-claude.jpg" />
        {" "}
        <PanelTop n="05" label={live.news ? "Blog & AI News" : "Blog"} icon="explain" color="#0E0E0E" />
        {" "}
        <div className="pt">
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
