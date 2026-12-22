import JsonLd from "@/components/JsonLd";
import ContactForm from "@/components/forms/ContactForm";
import { Crumb, LabsShell } from "@/components/labs/LabsKit";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";
import "@/designs/labs-service/labs-service.css";

export const metadata = pageMeta({
  title: "Book a Free AI Audit | Jade AI Labs",
  description: "Book a free 30-minute AI audit with Jade AI Labs. Bring any use case or custom request and leave with a written plan, whether you hire us or not.",
  path: "/labs/book",
  image: "/og/labs.png",
});

// Cal.com link (e.g. https://cal.com/omjade/ai-audit). Until it is set, the request form alone is used.
const cal = process.env.NEXT_PUBLIC_CALCOM_URL;

export default function Book() {
  return (
    <>
      <JsonLd data={graph(breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }, { name: "Free AI audit", path: "/labs/book" }]))} />
      <LabsShell>
        <Crumb items={[{ name: "Free AI audit" }]} />
        <section className="wrap lt-hero" style={{ alignItems: "start" }}>
          <div>
            <span className="mono">30 minutes · no slides</span>
            <h1 className="disp big">Tell us what you <span className="lime">need built.</span></h1>
            <p className="lt-lead">A task that eats your team&apos;s time, a product idea or a custom request: bring any use case. In 30 minutes we work out the best way to build it. You leave with a written plan, whether you hire us or not.</p>
            <ul style={{ margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "10px", fontSize: "17px", lineHeight: 1.6, color: "#C7D1CB" }}>
              <li>We look at your use case and what a good result means for you.</li>
              <li>We tell you if AI is the wrong answer.</li>
              <li>You get next steps in writing, with a fixed quote if you want one.</li>
            </ul>
          </div>
          <div className="lt-form">
            {cal && (
              <a href={cal} target="_blank" rel="noopener" className="btn b-lime">Pick a time <span className="ar" aria-hidden="true">→</span></a>
            )}
            <span className="mono">{cal ? "Or send the details first" : "Request your audit"}</span>
            <ContactForm source="labs-audit">
              <input type="hidden" name="topic" value="ai-project" />
              <label>Your name<input name="name" autoComplete="name" required maxLength={100} /></label>
              <label>Work email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
              <label>Business name (optional)<input name="org" autoComplete="organization" maxLength={200} /></label>
              <label>Website (optional)<input name="link" type="url" inputMode="url" maxLength={500} /></label>
              <label>What do you need?<textarea name="message" rows={4} required minLength={10} maxLength={5000} placeholder="Describe the task, idea or problem in your own words. No technical details needed." /></label>
              <button type="submit" className="btn b-lime">Request my free audit <span className="ar" aria-hidden="true">→</span></button>
            </ContactForm>
            <span style={{ fontSize: "13px", color: "#8DA098" }}>We reply within two working days with a time that suits you.</span>
          </div>
        </section>
      </LabsShell>
    </>
  );
}
