import Link from "next/link";
import Pic from "@/components/Pic";
import Art from "./Art";

export default function Pw() {
  return (
    <div className="pw wrap">
      <aside className="rail">
        <div className="toc">
          <span className="mono">
            On this page
          </span>
          <a href="#chatbot-vs-agent" className="on">
            Chatbot vs agent
          </a>
          <a href="#how">
            How an agent works
          </a>
          <a href="#where">
            Where you already use agents
          </a>
          <a href="#build">
            Build one yourself
          </a>
          <a href="#faq">
            FAQ
          </a>
          <div className="prog">
            <i />
          </div>
        </div>
      </aside>
      <Art />
      <aside className="rail r2">
        <a href="https://omjade.gumroad.com/l/claude-video-editing-skills" className="c-prod cp-s" target="_blank" rel="noopener">
          <Pic src="/images/claude-video-editing-skills-cover.jpg" alt="Claude Video Editing Skills Pack cover" preload />
          <div className="cp-b">
            <span className="c-tag dk">
              Digital product
            </span>
            {" "}
            <b>
              Claude Video Editing Skills Pack
            </b>
            <p>
              10 reel styles, auto captions and silence removal. One-time purchase.
            </p>
            <span className="cp-p">
              <b>
                $29
              </b>
              <span className="btn lime">
                {"Get it on Gumroad "}
                <span className="ar" aria-hidden="true">
                  →
                </span>
              </span>
            </span>
          </div>
        </a>
        <div className="r-mini">
          <svg aria-hidden="true" width="30" height="30" viewBox="0 0 40 40">
            <rect width="40" height="40" rx="12" fill="#0E0E0E" />
            <text x="20" y="26" textAnchor="middle" fontFamily="Inter Tight, Inter, sans-serif" fontWeight="800" fontSize="15" letterSpacing="-.8" fill="#FFFFFF">
              mas
              <tspan fill="#C8F542">
                .
              </tspan>
            </text>
          </svg>
          <b>
            Modern AI Society
          </b>
          <p>
            <s>
              $9
            </s>
            {" "}
            <b>
              $6
            </b>
            /month for life
          </p>
          <Link href="/community" className="t-go">
            {"Join "}
            <span className="ar" aria-hidden="true">
              →
            </span>
          </Link>
        </div>
      </aside>
    </div>
  );
}
