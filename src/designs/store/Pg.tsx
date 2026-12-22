import SubscribeForm from "@/components/forms/SubscribeForm";
import { live } from "@/lib/sections";
import Link from "next/link";
import Pic from "@/components/Pic";
import Sec from "./Sec";
import Sec2 from "./Sec2";

import ProductList from "./ProductList";

// view="home": the store front with every product. view="product": one product's full page.
export default function Pg({ view }: { view: "home" | "product" }) {
  const home = view === "home";
  return (
    <div className="pg">
      {home && (
<section className="sth wrap">
        <div className="sth-l reveal">
          <span className="kick">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 9h16l-1-4H5zM5 9v10h14V9M10 19v-5h4v5" />
            </svg>
            The store
          </span>
          {" "}
          <h1>
            {"The tools I use, "}
            <span className="hl">
              packed for you.
            </span>
          </h1>
          {" "}
          <p className="lead">
            Skills, templates and prompt packs from my own workflow. Pay once, download instantly, keep the files. Checkout is on Gumroad.
          </p>
          {" "}
          <div className="acts">
            <Link href="/store/claude-video-editing-skills" className="btn dark">
              {"See the Claude skills pack "}
              <span className="ar" aria-hidden="true">
                →
              </span>
            </Link>
            <a href="#notify" className="btn">
              Get notified of new drops
            </a>
          </div>
          {" "}
          <div className="trust">
            <span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M13 3 5 14h6l-1 7 8-11h-6z" />
              </svg>
              Instant download
            </span>
            <span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="m5 12 5 5 9-10" />
              </svg>
              Pay once, no subscription
            </span>
            <span>
              <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3" />
              </svg>
              Free future updates
            </span>
          </div>
        </div>
        {" "}
        <div className="sth-r reveal">
          <div className="cov-wrap">
            <Pic src="/images/claude-video-editing-skills-cover.jpg" alt="Claude Video Editing Skills Pack" className="cov" preload />
            <span className="price-tag">
              $29
            </span>
            {" "}
            <span className="sc sc1">
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 20h4L19 9l-4-4L4 16z" />
                <path d="m13 7 4 4" />
              </svg>
              Auto captions
            </span>
            <span className="sc sc2">
              <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3" />
              </svg>
              Silence removal
            </span>
            <span className="sc sc3">
              10 styles
            </span>
          </div>
        </div>
      </section>
      )}
      {home && <ProductList />}
      {!home && (
        <>
<section className="sec soft" id="pack">
        <div className="wrap pk">
          {" "}
          <div className="pk-l">
            <Pic src="/images/claude-video-editing-skills-cover.jpg" alt="Claude Video Editing Skills Pack cover" preload />
          </div>
          {" "}
          <div className="pk-r">
            <span className="pc-c">
              <i style={{ background: "#0E0E0E" }} />
              Video production and editing
            </span>
            {" "}
            <h1>
              Claude Video Editing Skills Pack
            </h1>
            {" "}
            <p className="pk-d">
              10 premium editing styles plus a core skill for Claude: auto captions, silence and filler-word removal, podcast to shorts, auto reframe and SFX. You record, you prompt, Claude edits.
            </p>
            {" "}
            <div className="buy">
              <div>
                <b>
                  $29
                </b>
                <span>
                  one-time · ZIP about 32 MB
                </span>
              </div>
              <a href="https://omjade.gumroad.com/l/claude-video-editing-skills" className="btn dark big" target="_blank" rel="noopener">
                {"Buy on Gumroad "}
                <span className="ar" aria-hidden="true">
                  →
                </span>
              </a>
            </div>
            {" "}
            <dl className="dt">
              <div>
                <dt>
                  Styles
                </dt>
                <dd>
                  10 premium reel styles
                </dd>
              </div>
              <div>
                <dt>
                  Core skill
                </dt>
                <dd>
                  Silence, filler-word removal, captions, reframe, clips
                </dd>
              </div>
              <div>
                <dt>
                  Format
                </dt>
                <dd>
                  SKILL.md + templates + scripts (ZIP)
                </dd>
              </div>
              <div>
                <dt>
                  Video
                </dt>
                <dd>
                  9:16 · 1080×1920
                </dd>
              </div>
              <div>
                <dt>
                  Works with
                </dt>
                <dd>
                  Claude Code, Claude app, Agent Skills
                </dd>
              </div>
              <div>
                <dt>
                  Fonts
                </dt>
                <dd>
                  Bundled, open license (OFL)
                </dd>
              </div>
              <div>
                <dt>
                  Extras
                </dt>
                <dd>
                  Setup guide + prompt sheet
                </dd>
              </div>
              <div>
                <dt>
                  Updates
                </dt>
                <dd>
                  Free future updates
                </dd>
              </div>
            </dl>
            {" "}
            <p className="disc">
              Unofficial product, not affiliated with, endorsed by or sponsored by Anthropic. "Claude" is a trademark of Anthropic, used only to describe compatibility.
            </p>
          </div>
        </div>
      </section>
          <Sec />
          <Sec2 />
        </>
      )}
<section className="sec">
        <div className="wrap">
          <div className="sh">
            <span className="k">
              How buying works
            </span>
            <h2>
              {"Ready in "}
              <span className="hl">
                about 10 minutes.
              </span>
            </h2>
            <p>
              Checkout happens on Gumroad. The files land in your Gumroad library, with free updates.
            </p>
          </div>
          {" "}
          <div className="hb">
            <div className="hbs">
              <span className="hs-n">
                1
              </span>
              <h3>
                Buy on Gumroad
              </h3>
              <p>
                Pay once in your currency. No subscription.
              </p>
            </div>
            <div className="hbs">
              <span className="hs-n">
                2
              </span>
              <h3>
                Download the ZIP
              </h3>
              <p>
                Copy the skill folders into your skills directory.
              </p>
            </div>
            <div className="hbs">
              <span className="hs-n">
                3
              </span>
              <h3>
                Run the setup
              </h3>
              <p>
                The guide takes about 10 minutes, with ffmpeg and Python 3.10+.
              </p>
            </div>
            <div className="hbs">
              <span className="hs-n">
                4
              </span>
              <h3>
                Prompt and post
              </h3>
              <p>
                Ask Claude to edit your clip in any of the 10 styles.
              </p>
            </div>
          </div>
          {" "}
          <div className="vs2">
            <div>
              <span className="mono">
                Editing apps and tools
              </span>
              <ul>
                <li>
                  Monthly subscription
                </li>
                <li>
                  Template look-alikes
                </li>
                <li>
                  Files live in their app
                </li>
              </ul>
            </div>
            <div className="on">
              <span className="mono">
                This pack
              </span>
              <ul>
                <li>
                  One-time purchase
                </li>
                <li>
                  10 designed styles
                </li>
                <li>
                  You own the files
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {!home && (
<section className="sec soft">
        <div className="wrap faq">
          <div>
            <span className="k dotk">
              Questions
            </span>
            <h2>
              Before you buy
            </h2>
          </div>
          <div>
            <details open>
              <summary>
                Can Claude edit videos?
              </summary>
              <p>
                Yes. With these skills and code execution, Claude transcribes your video, cuts pauses and filler words, adds captions and graphics, mixes sound effects and renders a finished MP4.
              </p>
            </details>
            <details>
              <summary>
                What do I need?
              </summary>
              <p>
                An AI assistant that supports Agent Skills and can run code, like Claude Code or the Claude desktop app with code execution, plus free tools: ffmpeg and Python 3.10+.
              </p>
            </details>
            <details>
              <summary>
                Does it add music?
              </summary>
              <p>
                No. It adds sound design and leaves headroom so you can add your own licensed music.
              </p>
            </details>
            <details>
              <summary>
                Can I use it for client videos?
              </summary>
              <p>
                Yes, for unlimited personal and client videos. Resale or redistribution of the files is not allowed.
              </p>
            </details>
          </div>
        </div>
      </section>
      )}
<section className="sec" id="notify">
        <div className="wrap">
          <div className="nx">
            <div>
              <span className="mono">
                Coming next
              </span>
              <h2>
                More packs are on the way.
              </h2>
              <p>
                Be first to hear when a new skill pack, template or prompt pack drops.
              </p>
              {" "}
              <SubscribeForm list="store-drops" source="store-drops" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                <div className="brief-form">
                  <label htmlFor="drops-email" className="sr-only">Email address</label>
                  <input id="drops-email" name="email" type="email" required autoComplete="email" placeholder="you@email.com" className="bf-in" />
                  <button type="submit" className="btn dark">
                    Notify me <span className="ar" aria-hidden="true">→</span>
                  </button>
                </div>
              </SubscribeForm>
            </div>
            {" "}
            <div className="nx-s">
              <div className="ghost g0">
                <span>
                  Next drop
                </span>
              </div>
              <div className="ghost g1">
                <span>
                  Next drop
                </span>
              </div>
              <div className="ghost g2">
                <span>
                  Next drop
                </span>
              </div>
            </div>
          </div>
          {" "}
          <div className="duo" style={{ marginTop: "18px" }}>
            {live.community && (
<div className="c-com">
              <svg aria-hidden="true" width="46" height="46" viewBox="0 0 40 40">
                <rect width="40" height="40" rx="12" fill="#0E0E0E" />
                <text x="20" y="26" textAnchor="middle" fontFamily="Inter Tight, Inter, sans-serif" fontWeight="800" fontSize="15" letterSpacing="-.8" fill="#FFFFFF">
                  mas
                  <tspan fill="#C8F542">
                    .
                  </tspan>
                </text>
              </svg>
              <div>
                <b>
                  Learn to build this with us
                </b>
                <p>
                  Step-by-step builds, templates and help inside Modern AI Society.
                </p>
              </div>
              {" "}
              <div className="c-com-p">
                <span>
                  <s>
                    $9
                  </s>
                  <b>
                    $6
                  </b>
                  /month for life
                </span>
                <Link href="/community" className="btn dark">
                  {"Join the community "}
                  <span className="ar" aria-hidden="true">
                    →
                  </span>
                </Link>
              </div>
            </div>
)}
            {live.labs && (
<div className="c-ag">
              <div>
                <span className="c-ag-l">
                  jade ai labs
                  <i style={{ color: "#C9F543", fontStyle: "normal" }}>
                    .
                  </i>
                </span>
                <b>
                  Want this running in your business?
                </b>
                <p>
                  Jade AI Labs builds AI agents and automations for businesses, from a free AI audit to a live system.
                </p>
              </div>
              {" "}
              <Link href="/labs" className="btn ag">
                {"Book a free AI audit "}
                <span className="ar" aria-hidden="true">
                  →
                </span>
              </Link>
            </div>
)}
          </div>
        </div>
      </section>
    </div>
  );
}
