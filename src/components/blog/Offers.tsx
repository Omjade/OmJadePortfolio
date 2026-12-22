import Link from "next/link";
import Pic from "@/components/Pic";
import SubscribeForm from "@/components/forms/SubscribeForm";
import { live } from "@/lib/sections";
import { offers } from "@/lib/site";
import type { List } from "@/lib/rules";

// The four offers every post carries (blog playbook section 3), drawn with the post design's classes.
// UTM tags follow the playbook. An offer whose section is not live yet is not shown.
const utm = (campaign: string, content: string) => `utm_source=omjade&utm_medium=blog&utm_campaign=${campaign}&utm_content=${content}`;

export function EmailOffer({ slug, list, title, text }: { slug: string; list: List; title: string; text: string }) {
  return (
    <div className="c-email">
      <span className="c-tag">Free</span>
      <div className="c-e-t">
        <span className="fi lime">
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </span>
        <div>
          <b>{title}</b>
          <p>{text}</p>
        </div>
      </div>
      <SubscribeForm list={list} source={`blog-${slug}`.slice(0, 80)} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <div className="brief-form">
          <label htmlFor={`email-${slug}`} className="sr-only">Email address</label>
          <input id={`email-${slug}`} name="email" type="email" required autoComplete="email" placeholder="you@email.com" className="bf-in" />
          <button type="submit" className="btn dark">
            Send it <span className="ar" aria-hidden="true">→</span>
          </button>
        </div>
      </SubscribeForm>
    </div>
  );
}

export function LabsOffer() {
  if (!live.labs) return null;
  return (
    <div className="c-ag">
      <div>
        <span className="c-ag-l">jade ai labs<i style={{ color: "#6FDCAE", fontStyle: "normal" }}>.</i></span>
        <b>Want this running in your business?</b>
        <p>Jade AI Labs builds AI agents and automations for businesses, from a free AI audit to a live system.</p>
      </div>
      <Link href={`/labs?${utm("labs", "cta2-labs")}`} className="btn ag">
        Book a free AI audit <span className="ar" aria-hidden="true">→</span>
      </Link>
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

export function CommunityOffer() {
  if (!live.community) return null;
  const c = offers.community;
  return (
    <div className="c-com">
      <MasMark />
      <div>
        <b>Learn to build this with us</b>
        <p>Step-by-step builds, templates and help inside Modern AI Society.</p>
      </div>
      <div className="c-com-p">
        <span><s>${c.wasMonthly}</s><b>${c.monthly}</b>/month for life</span>
        <Link href={`/community?${utm("community", "cta3-community")}`} className="btn dark">
          Join the community <span className="ar" aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}

export function ProductCard({ small = true }: { small?: boolean }) {
  const p = offers.products[0];
  const href = live.store ? `/store/${p.slug}` : `${p.url}?${utm("product", "cta4-product")}`;
  const ext = !live.store;
  return (
    <a href={href} className={`c-prod${small ? " cp-s" : ""}`} target={ext ? "_blank" : undefined} rel={ext ? "noopener" : undefined}>
      <Pic src={p.cover} alt={`${p.name} cover`} loading="lazy" sizes="(max-width: 700px) 90vw, 280px" />
      <div className="cp-b">
        <span className="c-tag dk">Digital product</span>
        <b>{p.name}</b>
        <p>10 reel styles, auto captions and silence removal. One-time purchase.</p>
        <span className="cp-p">
          <b>${p.price}</b>
          <span className="btn lime">
            {live.store ? "See the pack" : "Get it on Gumroad"} <span className="ar" aria-hidden="true">→</span>
          </span>
        </span>
      </div>
    </a>
  );
}

export function CommunityMini() {
  if (!live.community) return null;
  const c = offers.community;
  return (
    <div className="r-mini">
      <MasMark />
      <b>Modern AI Society</b>
      <p><s>${c.wasMonthly}</s> <b>${c.monthly}</b>/month for life</p>
      <Link href={`/community?${utm("community", "rail")}`} className="t-go">
        Join <span className="ar" aria-hidden="true">→</span>
      </Link>
    </div>
  );
}
