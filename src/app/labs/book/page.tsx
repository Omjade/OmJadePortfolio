import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { Faq, Head, LabsShell } from "@/components/labs/LabsKit";
import LabsForm from "@/components/labs/LabsForm";
import { faqLd } from "@/lib/labs-seo";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";
import "@/designs/labs-service/labs-service.css";

export const metadata = pageMeta({
  title: "Book a Free AI Audit | Jade AI Labs",
  description: "Book a free 30-minute AI audit with Jade AI Labs. Find the tasks worth automating first and leave with a written plan, whether you hire us or not.",
  path: "/labs/book",
  image: "/og/labs.png",
});

// Cal.com link (e.g. https://cal.com/omjade/ai-audit). Until it is set, the request form alone is used.
const cal = process.env.NEXT_PUBLIC_CALCOM_URL;

const minutes = [
  ["0 to 10", "Your week", "You show us the task that eats the most time. We ask who does it, how often and what goes wrong."],
  ["10 to 20", "The options", "We compare what could fix it: a setting you already have, a simple automation or a custom agent."],
  ["20 to 30", "The first step", "We agree what to try first, what it must never do and how you would measure it."],
];
const plan = [
  ["Your top three tasks", "Ranked by time saved and effort"],
  ["What to build first", "In plain words, with a simple map"],
  ["What not to automate", "And why a person should keep it"],
  ["Rules and risks", "Privacy, approvals and hand-off"],
  ["Time and price", "A fixed quote, if you want one"],
];
const faq = [
  { q: "Is the AI audit really free?", a: "Yes. There is no card, no trial and no obligation. It helps us find projects that fit, and it gives you a plan you can use with anyone." },
  { q: "What should I prepare?", a: "One task you would like to hand over, and a real example of it: a message, a form or a spreadsheet with private details removed. That is enough." },
  { q: "Will this be a sales pitch?", a: "No slides. We talk about your work. If AI is the wrong answer, or a tool you already pay for can do it, we say so." },
  { q: "Who will I speak to?", a: "Om Jade, who runs the studio and builds the systems. You won't be passed to a sales team." },
  { q: "What happens after the call?", a: "You get the written plan by email. If you want us to build it, the plan includes a fixed quote. If not, it is yours to keep." },
];

export default function Book() {
  return (
    <>
      <JsonLd data={graph(faqLd(faq), breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }, { name: "Free AI audit", path: "/labs/book" }]))} />
      <LabsShell>
        <section className="wrap lt-ask">
          <div className="lt-ask-l">
            <span className="mono">Free AI audit · 30 minutes · online</span>
            <h1 className="disp big">Find the hours AI can <span className="lime">give back to you.</span></h1>
            <p className="lt-lead">Show us one task your team is tired of. In 30 minutes we work out if AI can take it over, and you leave with a written plan. It is yours to keep, whether you hire us or not.</p>
            <div className="lt-plan" role="img" aria-label="Example of the written plan: top three tasks, what to build first, what not to automate, rules and risks, time and price">
              <div aria-hidden="true">
                <div className="lt-plan-h"><b>Your AI plan</b><span>Example</span></div>
                {plan.map(([t, d], i) => <div key={t} className="lt-plan-r"><i>{i + 1}</i><span><b>{t}</b><small>{d}</small></span></div>)}
              </div>
            </div>
          </div>
          <div className="lt-ask-r">
            {cal && <a href={cal} target="_blank" rel="noopener" className="btn b-lime">Pick a time now <span className="ar" aria-hidden="true">→</span></a>}
            <LabsForm source="labs-audit" title={cal ? "Or send the details first" : "Request your free audit"} button="Request my free audit" />
            <ul className="lt-sure"><li>No card and no obligation</li><li>NDA on request before the call</li><li>Reply within two working days</li></ul>
          </div>
        </section>
        <section className="white" style={{ padding: "var(--sec) 0" }}>
          <div className="wrap lt-col">
            <Head kicker="What happens on the call" title="Thirty minutes, used well." />
            <div className="lt-min reveal">
              {minutes.map(([m, t, d]) => <div key={m}><span>{m} min</span><h3 className="disp">{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>
        <section className="wrap lt-fit reveal" style={{ paddingTop: "var(--sec)" }}>
          <div><h2 className="disp big">A good fit if</h2><ul><li>Your team repeats the same task every day</li><li>Calls, messages or leads get missed</li><li>People copy data from one tool to another</li><li>You have an idea and want an honest opinion</li></ul></div>
          <div><h2 className="disp big">Also fine if</h2><ul><li>Your process is still messy or not written down</li><li>You don&apos;t know which tool you need</li><li>Something is half built and got stuck</li><li>Your request isn&apos;t on our website. <Link href="/labs/contact">Just ask us</Link></li></ul></div>
        </section>
        <Faq title="Before you book" items={faq} />
      </LabsShell>
    </>
  );
}
