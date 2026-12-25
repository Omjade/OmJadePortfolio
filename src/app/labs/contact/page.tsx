import JsonLd from "@/components/JsonLd";
import { LabsShell } from "@/components/labs/LabsKit";
import LabsForm from "@/components/labs/LabsForm";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import { labsOrg } from "@/lib/labs-seo";
import "@/designs/labs-service/labs-service.css";

export const metadata = pageMeta({
  title: "Contact Jade AI Labs | Start an AI Project",
  description: "Tell Jade AI Labs what you want to build: an AI agent, an automation, a website or custom software. Share a few details and get a reply in two working days.",
  path: "/labs/contact",
  image: "/og/labs.png",
});

const next = [
  ["We read it", "A person reads your message, not a bot. If something is unclear, we ask."],
  ["You get a reply", "Within two working days, with our first thoughts and a time to talk."],
  ["You get a plan", "What to build, how long it takes and a fixed quote. No obligation."],
];

export default function LabsContact() {
  return (
    <>
      <JsonLd data={graph(labsOrg, breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }, { name: "Contact", path: "/labs/contact" }]))} />
      <LabsShell current="/labs/contact">
        <section className="wrap lt-ask">
          <div className="lt-ask-l">
            <span className="mono">Contact Jade AI Labs</span>
            <h1 className="disp big">Tell us what you <span className="lime">want built.</span></h1>
            <p className="lt-lead">A few details help us answer properly the first time. Not sure about something? Leave it out.</p>
            <ol className="lt-next">
              {next.map(([t, d], i) => <li key={t}><i aria-hidden="true">{i + 1}</i><span><b>{t}</b>{d}</span></li>)}
            </ol>
            <p className="lt-mail">
              <span>Prefer email? Write to us directly.</span>
              <a href={`mailto:${site.email}?subject=${encodeURIComponent("Project for Jade AI Labs")}`}>{site.email}</a>
            </p>
          </div>
          <LabsForm source="labs-contact" full title="Your project" button="Send my request" />
        </section>
      </LabsShell>
    </>
  );
}
