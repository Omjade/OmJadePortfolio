import Link from "next/link";
import { live } from "@/lib/sections";
import "./two-ways.css";

// Two clear next steps, used on About and AI News: learn it (community) or have it built (agency).
export default function TwoWays({ from, className = "" }: { from: string; className?: string }) {
  const q = (c: string) => `utm_source=omjade&utm_medium=site&utm_campaign=${c}&utm_content=${from}`;
  return (
    <div className={`tw ${className}`}>
      {live.community && (
        <Link href={`/community?${q("community")}`} className="tw-c">
          <span className="tw-l">Modern AI Society</span>
          <b>Learn AI by building it</b>
          <span className="tw-g">Join the community <i aria-hidden="true">→</i></span>
        </Link>
      )}
      {live.labs && (
        <Link href={`/labs?${q("labs")}`} className="tw-c dk">
          <span className="tw-l">Jade AI Labs</span>
          <b>Get AI working in your business</b>
          <span className="tw-g">See the agency <i aria-hidden="true">→</i></span>
        </Link>
      )}
    </div>
  );
}
