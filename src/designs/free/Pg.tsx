import Link from "next/link";
import Fh from "./Fh";
import Logos from "./Logos";
import Course from "./Course";
import Roadmaps from "./Roadmaps";
import Guides from "./Guides";
import Wrap4 from "./Wrap4";
import Wrap5 from "./Wrap5";
import Brief from "./Brief";
import { postsInCategory } from "@/content/blog";
import { live } from "@/lib/sections";
import { offers } from "@/lib/site";

// Free library (design 21). Sections that need content which doesn't exist yet stay hidden.
export default function Pg() {
  const tutorials = postsInCategory("tutorials");
  const tools = postsInCategory("tools");
  return (
    <div className="pg">
      <Fh tutorials={tutorials.length > 0} tools={tools.length > 0} />
      <Logos />
      {live.course && <Course />}
      <Roadmaps />
      <Guides />
      {tutorials.length > 0 && (
        <section className="sec" id="tutorials">
          <Wrap4 posts={tutorials} />
        </section>
      )}
      {tools.length > 0 && (
        <section className="sec ink" id="tools">
          <Wrap5 posts={tools} />
        </section>
      )}
      {live.dailyBrief && <Brief />}
      {live.community && (
        <section className="sec soft">
          <div className="wrap">
            <div className="cta-band">
              <div>
                <span className="mono">Go further</span>
                <h2>Want the templates and help?</h2>
                <p>Learn it step by step with help when you get stuck and the full template library inside Modern AI Society.</p>
              </div>
              <div>
                <Link href="/community" className="btn dark">
                  Join for ${offers.community.monthly}/month <span className="ar" aria-hidden="true">→</span>
                </Link>
                <span>or ${offers.community.yearly} a year</span>
              </div>
              <div className="cbars" aria-hidden="true"><i /><i /><i /></div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
