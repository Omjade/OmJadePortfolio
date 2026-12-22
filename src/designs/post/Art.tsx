import Link from "next/link";
import Pic from "@/components/Pic";


export default function Art() {
  return (
    <article className="art">
      {" "}
      <nav className="bc mono">
        <Link href="/">
          Home
        </Link>
        {" / "}
        <Link href="/blog">
          Blog
        </Link>
        {" / "}
        <a href="#">
          Learn AI
        </a>
      </nav>
      {" "}
      <span className="pc-c">
        <i style={{ background: "#C8F542" }} />
        Learn AI · Hub: AI agents
      </span>
      {" "}
      <h1 className="ph1">
        What is an AI agent? A simple guide
      </h1>
      {" "}
      <p className="dek">
        An AI agent is an AI that doesn't just answer you; it takes steps to finish a task. Here is how it works, in plain words.
      </p>
      {" "}
      <div className="byline">
        <Pic src="/images/om-jade-portrait.jpg" alt="Om Jade" preload />
        <div>
          <b>
            Om Jade
          </b>
          <small>
            Agentic AI Engineer · Updated 19 Dec 2026 · 6 min read
          </small>
        </div>
        <span className="share">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="12" r="2.5" />
            <circle cx="18" cy="6" r="2.5" />
            <circle cx="18" cy="18" r="2.5" />
            <path d="m8 11 8-4M8 13l8 4" />
          </svg>
          {" Share"}
        </span>
      </div>
      {" "}
      <div className="kt">
        <span className="mono">
          Key takeaways
        </span>
        <ul>
          <li>
            A chatbot answers questions. An AI agent plans steps and uses tools to finish a task.
          </li>
          <li>
            Agents work in a loop: look at the goal, pick a step, use a tool, check the result, repeat.
          </li>
          <li>
            The software around the model decides which tools it can use and when it stops.
          </li>
          <li>
            Good agents still need limits, and a person to approve important actions.
          </li>
        </ul>
      </div>
      {" "}
      <figure className="fig">
        <svg viewBox="0 0 640 260" className="loop" aria-label="The agent loop: goal, plan, use a tool, check, repeat">
          <rect x="20" y="100" width="120" height="60" rx="16" fill="#0E0E0E" />
          <text x="80" y="136" textAnchor="middle" fill="#C8F542" fontFamily="Inter Tight, Inter, sans-serif" fontWeight="800" fontSize="18">
            Goal
          </text>
          <path d="M140 130h40" stroke="#0E0E0E" strokeWidth="3" />
          <circle cx="380" cy="130" r="100" fill="none" stroke="#0E0E0E" strokeWidth="3" strokeDasharray="8 8">
            <animateTransform attributeName="transform" type="rotate" from="0 380 130" to="360 380 130" dur="30s" repeatCount="indefinite" />
          </circle>
          <g fontFamily="Inter Tight, Inter, sans-serif" fontWeight="800" fontSize="16" textAnchor="middle">
            <rect x="320" y="10" width="120" height="44" rx="22" fill="#C8F542" stroke="#0E0E0E" strokeWidth="3" />
            <text x="380" y="38">
              Plan
            </text>
            <rect x="440" y="108" width="140" height="44" rx="22" fill="#fff" stroke="#0E0E0E" strokeWidth="3" />
            <text x="510" y="136">
              Use a tool
            </text>
            <rect x="320" y="206" width="120" height="44" rx="22" fill="#fff" stroke="#0E0E0E" strokeWidth="3" />
            <text x="380" y="234">
              Check
            </text>
            <rect x="180" y="108" width="110" height="44" rx="22" fill="#fff" stroke="#0E0E0E" strokeWidth="3" />
            <text x="235" y="136">
              Decide
            </text>
          </g>
          <circle r="8" fill="#0E0E0E">
            <animateMotion dur="6s" repeatCount="indefinite" path="M380 30 A100 100 0 1 1 379.9 30" />
          </circle>
        </svg>
        <figcaption>
          The agent loop. It keeps going until the task is done or it hits a limit.
        </figcaption>
      </figure>
      {" "}
      <h2 id="chatbot-vs-agent">
        Chatbot vs agent
      </h2>
      {" "}
      <p>
        When you ask a chatbot a question, it gives you an answer and stops. An agent gets a goal instead, like "book a table for four on Saturday", and works out the steps on its own: search, compare, fill the form, confirm.
      </p>
      {" "}
      <p>
        Think of a chatbot as a friend who gives directions, and an agent as a friend who drives you there.
      </p>
      {" "}
      <div className="c-email">
        <span className="c-tag">
          Free
        </span>
        <div className="c-e-t">
          <span className="fi lime">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
          </span>
          <div>
            <b>
              Get the free AI agents starter guide
            </b>
            <p>
              The tools, prompts and first projects to build your own agent.
            </p>
          </div>
        </div>
        {" "}
        <div className="brief-form">
          <span>
            you@email.com
          </span>
          <a href="#" className="btn dark">
            {"Send it "}
            <span className="ar" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
      {" "}
      <h2 id="how">
        How an agent works
      </h2>
      {" "}
      <p>
        Most agents repeat a simple loop. The model reads the goal, decides the next step, uses a tool such as a browser, a calculator or your calendar, looks at what happened, and decides again. It keeps going until the task is done or it hits a limit.
      </p>
      {" "}
      <div className="cmpt">
        <div>
          <span className="mono">
            Chatbot
          </span>
          <b>
            Answers
          </b>
          <ul>
            <li>
              One reply
            </li>
            <li>
              No tools
            </li>
            <li>
              You do the work
            </li>
          </ul>
        </div>
        <div className="on">
          <span className="mono">
            AI agent
          </span>
          <b>
            Acts
          </b>
          <ul>
            <li>
              Many steps
            </li>
            <li>
              Uses tools
            </li>
            <li>
              Finishes the task
            </li>
          </ul>
        </div>
      </div>
      {" "}
      <div className="ad mono">
        Advertisement · in-article
      </div>
      {" "}
      <h2 id="where">
        Where you already use agents
      </h2>
      {" "}
      <p>
        Newer assistants can use your computer, browse the web or run errands for you. The idea is the same in each: a model, a set of tools, and a loop with limits.
      </p>
      {" "}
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
      {" "}
      <h2 id="build">
        Build one yourself
      </h2>
      {" "}
      <p>
        The fastest way to understand agents is to build a small one: a new email comes in, the agent reads it, decides what it needs, updates a sheet and drafts a reply for you to approve.
      </p>
      {" "}
      <div className="wf2">
        <div className="">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
          </svg>
          <span>
            New email
          </span>
        </div>
        <div className="ai">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
            <path fill="#D97757" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z" />
          </svg>
          <span>
            Agent decides
          </span>
        </div>
        <div className="">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
            <path fill="#34A853" d="M11.318 12.545H7.91v-1.909h3.41v1.91zM14.728 0v6h6l-6-6zm1.363 10.636h-3.41v1.91h3.41v-1.91zm0 3.273h-3.41v1.91h3.41v-1.91zM20.727 6.5v15.864c0 .904-.732 1.636-1.636 1.636H4.909a1.636 1.636 0 0 1-1.636-1.636V1.636C3.273.732 4.005 0 4.909 0h9.318v6.5h6.5zm-3.273 2.773H6.545v7.909h10.91v-7.91zm-6.136 4.636H7.91v1.91h3.41v-1.91z" />
          </svg>
          <span>
            Update sheet
          </span>
        </div>
        <div className="">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24">
            <path fill="#EA4335" d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
          </svg>
          <span>
            Draft reply
          </span>
        </div>
      </div>
      {" "}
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
      {" "}
      <h2 id="faq">
        FAQ
      </h2>
      {" "}
      <details open>
        <summary>
          Is ChatGPT an AI agent?
        </summary>
        <p>
          On its own it is a chatbot. When it can browse, run code or use apps to finish a task for you, it is working as an agent.
        </p>
      </details>
      {" "}
      <details>
        <summary>
          Can I build an agent without coding?
        </summary>
        <p>
          Yes. No-code tools like n8n, Make and Zapier let you connect a model to your apps with drag-and-drop steps.
        </p>
      </details>
      {" "}
      <details>
        <summary>
          Are AI agents safe?
        </summary>
        <p>
          They are as safe as their limits. Give them only the access they need, and keep a person approving anything that sends, pays or deletes.
        </p>
      </details>
      {" "}
      <div className="srcs">
        <span className="mono">
          Sources
        </span>
        <p>
          Anthropic, "Building effective agents" (2024) · Hugging Face, AI Agents Course · [Add every source used, with links]
        </p>
      </div>
      {" "}
      <div className="author">
        <Pic src="/images/om-jade-portrait.jpg" alt="Om Jade" preload />
        <div>
          <span className="mono">
            About the author
          </span>
          <b>
            Om Jade
          </b>
          <p>
            Agentic AI Engineer and AI creator with a B.Tech in AI and Data Science. He builds LLM apps and agents and explains AI to 20K+ monthly viewers.
          </p>
        </div>
      </div>
      {" "}
    </article>
  );
}
