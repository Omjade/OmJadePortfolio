import Link from "next/link";
import Pic from "@/components/Pic";
import SubscribeForm from "@/components/forms/SubscribeForm";
import { live } from "@/lib/sections";
import { featuredProduct, offers } from "@/lib/site";
import "./offers.css";
import type { List } from "@/lib/rules";

// The four offers every post carries (blog playbook section 3). Each has its own look, so a reader never sees the same box twice.
// UTM tags follow the playbook. An offer whose section is not live yet is not shown.
const utm = (campaign: string, content: string) => `utm_source=omjade&utm_medium=blog&utm_campaign=${campaign}&utm_content=${content}`;

export function EmailOffer({ slug, list, title, text }: { slug: string; list: List; title: string; text: string }) {
  return (
    <div className="c-email">
      <span className="c-tag">Free</span>
      <div className="c-e-t">
        <b>{title}</b>
        <p>{text}</p>
      </div>
      <SubscribeForm list={list} source={`blog-${slug}`.slice(0, 80)} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div className="brief-form">
          <label htmlFor={`email-${slug}`} className="sr-only">Email address</label>
          <input id={`email-${slug}`} name="email" type="email" required autoComplete="email" placeholder="you@email.com" className="bf-in" />
          <button type="submit" className="btn dark">
            Send it to me <span className="ar" aria-hidden="true">→</span>
          </button>
        </div>
      </SubscribeForm>
    </div>
  );
}

// Dark green, for business readers: one question, one button, and what an agent does while they are away.
export function LabsOffer({ from = "blog", links = [] }: { from?: string; links?: { href: string; label: string }[] }) {
  if (!live.labs) return null;
  return (
    <div className="o-box">
      <div className="o-labs">
        <div className="o-in">
          <div className="o-t">
            <span className="o-labs-l">jade ai labs<i>.</i></span>
            <b className="o-h">Who answers your customers after you close?</b>
            <p>An AI agent can reply, book and follow up all night. Find out which job to hand over first.</p>
            <Link href={`/labs/book?${utm("labs", `${from}-labs`)}`} className="o-btn">
              Get my free AI audit <span aria-hidden="true">→</span>
            </Link>
            <small>30 minutes. The written plan is yours to keep.</small>
          </div>
          <div className="o-chat" aria-hidden="true">
            <em>Example · 9:42 pm</em>
            <span>Hi, are you open tomorrow?</span>
            <span className="a">Yes, from 9. Shall I hold 10:30 for you?</span>
            <span>Yes please!</span>
            <strong><i>✓</i>Booked while you were away</strong>
          </div>
        </div>
        {links.length > 0 && <p className="o-more">What we build: {links.slice(0, 3).map((l, i) => <span key={l.href}>{i > 0 && " · "}<Link href={l.href}>{l.label}</Link></span>)}</p>}
      </div>
    </div>
  );
}

function MasMark() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" rx="12" fill="#0E0E0E" />
      <text x="20" y="26" textAnchor="middle" fontWeight="800" fontSize="15" letterSpacing="-.8" fill="#FFFFFF" style={{ fontFamily: "var(--f-tight)" }}>
        mas<tspan fill="#C8F542">.</tspan>
      </text>
    </svg>
  );
}

// Lime, for people who want to learn: the difference between reading and building, and the price.
export function CommunityOffer({ from = "blog" }: { from?: string }) {
  if (!live.community) return null;
  const c = offers.community;
  return (
    <div className="o-box">
      <div className="o-com">
        <div className="o-in">
          <div className="o-t">
            <span className="o-com-t"><MasMark />Modern AI Society</span>
            <b className="o-h">Others read about AI. Members build with it.</b>
            <p>Step-by-step builds, ready templates and people who answer when you get stuck.</p>
            <Link href={`/community?${utm("community", `${from}-community`)}`} className="o-btn">
              Start building with us <span aria-hidden="true">→</span>
            </Link>
            <small><s>${c.wasMonthly}</s> <b>${c.monthly}</b> a month. Join now and keep this price for life.</small>
          </div>
          <div className="o-lesson" aria-hidden="true">
            <i><svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg></i>
            <b>Build your first AI agent</b>
            <span><u /></span>
            <ol><li>Watch</li><li>Build</li><li>Share</li></ol>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProductCard({ small = true }: { small?: boolean }) {
  const p = featuredProduct;
  return (
    <div className="o-box">
      <Link href={`/store/${p.slug}`} className={`o-prod${small ? " sm" : ""}`}>
        <Pic src={p.cover} alt={`${p.name} cover`} loading="lazy" sizes={small ? "300px" : "(max-width: 700px) 90vw, 520px"} />
        <span className="o-prod-b">
          <b>{p.name}</b>
          {!small && <span>{p.short}</span>}
          <span className="o-prod-f"><b>${p.price}</b><span className="o-go">Get the pack <span aria-hidden="true">→</span></span></span>
        </span>
      </Link>
    </div>
  );
}

export function CommunityMini() {
  if (!live.community) return null;
  return (
    <Link href={`/community?${utm("community", "rail")}`} className="o-mini">
      <MasMark />
      <span><b>Modern AI Society</b><small>Learn AI by building it</small></span>
      <span className="o-mini-a" aria-hidden="true">→</span>
    </Link>
  );
}

export function LabsMini() {
  if (!live.labs) return null;
  return (
    <Link href={`/labs/book?${utm("labs", "rail")}`} className="o-mini labs">
      <span><b>Free AI audit</b><small>For your business, by Jade AI Labs</small></span>
      <span className="o-mini-a" aria-hidden="true">→</span>
    </Link>
  );
}
