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

// Dark green, for business readers: what happens, in three steps.
export function LabsOffer({ from = "blog", links = [] }: { from?: string; links?: { href: string; label: string }[] }) {
  if (!live.labs) return null;
  return (
    <div className="o-labs">
      <span className="o-labs-l">jade ai labs<i>.</i></span>
      <b className="o-labs-h">Want this running in your business?</b>
      <ol>
        <li><b>Free AI audit</b>30 minutes about your work</li>
        <li><b>A written plan</b>What to build, and the price</li>
        <li><b>A live system</b>Built, tested and handed over</li>
      </ol>
      <Link href={`/labs/book?${utm("labs", `${from}-labs`)}`} className="btn ag">
        Book the free audit <span className="ar" aria-hidden="true">→</span>
      </Link>
      {links.length > 0 && <p className="o-labs-x">Read more: {links.map((l, i) => <span key={l.href}>{i > 0 && ", "}<Link href={l.href}>{l.label}</Link></span>)}</p>}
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

// Lime, for people who want to learn: who it is for and what is inside.
export function CommunityOffer({ from = "blog" }: { from?: string }) {
  if (!live.community) return null;
  const c = offers.community;
  return (
    <div className="o-com">
      <div className="o-com-t">
        <MasMark />
        <span>Modern AI Society</span>
      </div>
      <b className="o-com-h">Learn to build this with us</b>
      <p>Step-by-step builds, ready templates and people who answer when you get stuck.</p>
      <div className="o-com-f">
        <Link href={`/community?${utm("community", `${from}-community`)}`} className="btn dark">
          See what&apos;s inside <span className="ar" aria-hidden="true">→</span>
        </Link>
        <span><b>${c.monthly}</b> a month, for life</span>
      </div>
    </div>
  );
}

export function ProductCard({ small = true }: { small?: boolean }) {
  const p = featuredProduct;
  return (
    <Link href={`/store/${p.slug}`} className={`o-prod${small ? " sm" : ""}`}>
      <Pic src={p.cover} alt={`${p.name} cover`} loading="lazy" sizes={small ? "300px" : "(max-width: 700px) 90vw, 420px"} />
      <span className="o-prod-b">
        <b>{p.name}</b>
        {!small && <span>{p.short}</span>}
        <span className="o-prod-f"><b>${p.price}</b><span className="o-go">See the pack <span aria-hidden="true">→</span></span></span>
      </span>
    </Link>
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
