import BrandIcon from "@/components/BrandIcon";
import SubscribeForm from "@/components/forms/SubscribeForm";
import { live } from "@/lib/sections";
import { offers } from "@/lib/site";
import Link from "next/link";
import Pic from "@/components/Pic";


export default function Div() {
  return (
    <div style={{ width: "390px", height: "1100px", boxSizing: "border-box", padding: "40px 20px", background: "#F7F7F4", fontFamily: "var(--f-sans)", color: "#0E0E0E", display: "flex", flexDirection: "column", alignItems: "center", gap: "18px" }}>
      {" "}
      <div data-picture-slot="" style={{ width: "96px", height: "96px", borderRadius: "999px", background: "#E6E6E3", display: "flex", alignItems: "center", justifyContent: "center", color: "#55575C", fontSize: "11px", overflow: "hidden", padding: "0" }}>
        <Pic src="/images/om-jade-portrait.jpg" alt="Om Jade" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 22%", display: "block" }} preload />
      </div>
      {" "}
      <div style={{ textAlign: "center", display: "flex", flexDirection: "column", gap: "6px" }}>
        {" "}
        <h1 style={{ margin: "0", fontFamily: "var(--f-tight)", fontWeight: "800", fontSize: "26px", letterSpacing: "-.02em" }}>
          Om Jade
        </h1>
        {" "}
        <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.5", color: "#3A3B3F" }}>
          AI and tech, explained simply. Agentic AI Engineer. @omjade_2854
        </p>
        {" "}
      </div>
      {" "}
      <nav aria-label="Social profiles" style={{ display: "flex", gap: "10px" }}>
        {" "}
        <a href="https://www.instagram.com/omjade_2854" className="soc" aria-label="Instagram"><BrandIcon name="instagram" /></a>
        <a href="https://www.youtube.com/@OmJade2854" className="soc" aria-label="YouTube"><BrandIcon name="youtube" /></a>
        <a href="https://www.linkedin.com/in/om-jade/" className="soc" aria-label="LinkedIn"><BrandIcon name="linkedin" /></a>
        <a href="https://x.com/omjade2854" className="soc" aria-label="X"><BrandIcon name="x" /></a>
        <a href="https://www.facebook.com/people/Om-Jade/61584897874495/" className="soc" aria-label="Facebook"><BrandIcon name="facebook" /></a>
        <a href="https://www.threads.com/@omjade_2854" className="soc" aria-label="Threads"><BrandIcon name="threads" /></a>
        {" "}
      </nav>
      {" "}
      <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "10px", paddingTop: "6px" }}>
        {" "}
        <Link href={live.free ? "/free" : "#bio-signup"} className="link" style={{ background: "#C8F542", borderColor: "#C8F542", minHeight: "68px" }}>
          <span style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            <span>
              Free AI resources
            </span>
            <span style={{ fontSize: "12px", fontWeight: "500" }}>
              Courses, guides and checklists
            </span>
          </span>
          <span aria-hidden="true">
            →
          </span>
        </Link>
        {" "}
        {live.community && (
<Link href="/community" className="link" style={{ background: "#0E0E0E", color: "#FFFFFF", borderColor: "#0E0E0E" }}>
          <span>
            Join Modern AI Society ($6/month for life)
          </span>
          <span aria-hidden="true">
            →
          </span>
        </Link>
)}
        {" "}
        <a href={live.store ? "/store/claude-video-editing-skills" : offers.products[0].url} className="link">
          <span>
            New: Claude Video Editing Skills Pack ($29)
          </span>
          <span aria-hidden="true">
            →
          </span>
        </a>
        {" "}
        <a href="https://www.youtube.com/@OmJade2854" className="link">
          <span>
            Latest YouTube video
          </span>
          <span aria-hidden="true">
            →
          </span>
        </a>
        {" "}
        {live.news && (
<Link href="/news" className="link">
          <span>
            This week in AI (news)
          </span>
          <span aria-hidden="true">
            →
          </span>
        </Link>
)}
        {" "}
        <Link href={live.labs ? "/labs" : "/contact?topic=ai-project"} className="link">
          <span>
            Jade AI Labs: AI for your business
          </span>
          <span aria-hidden="true">
            →
          </span>
        </Link>
        {" "}
        <Link href="/" className="link">
          <span>
            Website
          </span>
          <span aria-hidden="true">
            →
          </span>
        </Link>
        {" "}
        <Link href="/contact?topic=brand" className="link">
          <span>
            Brand partnerships
          </span>
          <span aria-hidden="true">
            →
          </span>
        </Link>
        {" "}
      </div>
      {" "}
      <SubscribeForm id="bio-signup" list="links" source="links" style={{ width: "100%", background: "#FFFFFF", border: "1px solid #E6E6E3", borderRadius: "16px", padding: "18px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "10px" }}>
        {" "}
        <label htmlFor="bio-email" style={{ fontWeight: "600", fontSize: "15px" }}>
          Get the weekly AI newsletter
        </label>
        {" "}
        <div style={{ display: "flex", gap: "8px" }}>
          <input id="bio-email" name="email" type="email" required autoComplete="email" placeholder="Your email" style={{ flex: "1", minWidth: "0", minHeight: "46px", padding: "0 14px", border: "1px solid #CFCFCB", borderRadius: "12px", font: "15px var(--f-sans)" }} />
          <button type="submit" style={{ minHeight: "46px", padding: "0 16px", border: "0", borderRadius: "12px", background: "#0E0E0E", color: "#FFFFFF", font: "600 15px var(--f-sans)", cursor: "pointer" }}>
            Join
          </button>
        </div>
        {" "}
      </SubscribeForm>
      {" "}
    </div>
  );
}
