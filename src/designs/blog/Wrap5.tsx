import Link from "next/link";
import Pic from "@/components/Pic";
import Pgrid3 from "./Pgrid3";

export default function Wrap5() {
  return (
    <div className="wrap">
      <div className="sh">
        <span className="k">
          More to read
        </span>
        <h2>
          {"Tools, careers and "}
          <span className="hl">
            the community.
          </span>
        </h2>
        <p>
          Every post ends with a free resource, so you leave with something you can use.
        </p>
      </div>
      {" "}
      <Pgrid3 />
      {" "}
      <div className="duo">
        <a href="https://omjade.gumroad.com/l/claude-video-editing-skills" className="c-prod" target="_blank" rel="noopener">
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
      </div>
    </div>
  );
}
