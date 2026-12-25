import Link from "next/link";
import FollowLine from "@/components/FollowLine";
import { allPosts } from "@/content/blog";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { CommunityOffer, LabsOffer, ProductCard } from "@/components/blog/Offers";
import { pageMeta } from "@/lib/seo";
import "./kit.css";

// The free AI starter kit, sent by email after signup and linked in the menu and footer. Kept out of search results.
export const metadata = pageMeta({ title: "Your Free AI Starter Kit | Om Jade", description: "Free AI courses, tools, prompts and a 7-day plan.", path: "/starter-kit", noindex: true });

const courses = [
  { t: "Elements of AI", by: "University of Helsinki", d: "The friendliest first course. What AI is and what it can't do. No coding.", u: "https://www.elementsofai.com/", l: "Complete beginners" },
  { t: "Anthropic courses", by: "Anthropic", d: "Learn to work with Claude, from everyday use to building with the API.", u: "https://anthropic.skilljar.com/", l: "Beginners to builders" },
  { t: "OpenAI Academy", by: "OpenAI", d: "Short sessions on using ChatGPT for work, study and small businesses.", u: "https://academy.openai.com/", l: "Everyday use" },
  { t: "AI Agents Course", by: "Hugging Face", d: "Understand agents, then build your own. You need some Python.", u: "https://huggingface.co/learn/agents-course", l: "Builders" },
  { t: "n8n courses", by: "n8n", d: "Build automations step by step in a visual editor.", u: "https://docs.n8n.io/courses/", l: "Automation" },
  { t: "Kaggle Learn", by: "Kaggle", d: "Bite-sized lessons in Python, data and machine learning, in your browser.", u: "https://www.kaggle.com/learn", l: "Data and code" },
];
const tools = [
  { t: "Claude", i: "i62daa69a", d: "Writing, thinking through problems and code.", u: "https://claude.ai" },
  { t: "Gemini", i: "i7383774e", d: "Handy if you live in Google apps.", u: "https://gemini.google.com" },
  { t: "Perplexity", i: "if9e93a5e", d: "Research with sources you can open and check.", u: "https://www.perplexity.ai" },
  { t: "n8n", i: "ic7b367ac", d: "Connect your apps and add AI steps.", u: "https://n8n.io" },
  { t: "Hugging Face", i: "ic237f731", d: "Try open models without installing anything.", u: "https://huggingface.co" },
  { t: "Ollama", i: "ib2cbfc43", d: "Run AI models on your own computer.", u: "https://ollama.com" },
];
const prompts = [
  { t: "Understand anything", p: "Explain [topic] to me like I'm new to it. Use one everyday comparison, then give me three things people often get wrong." },
  { t: "Turn a mess into a plan", p: "Here are my rough notes: [paste]. Turn them into a clear plan with steps, who does what, and what is still missing. Ask me before you guess." },
  { t: "Better emails", p: "Rewrite this email so it is short, warm and clear. Keep my meaning. Give me two versions: friendly and formal. [paste]" },
  { t: "Check my thinking", p: "I plan to [decision]. Give me the strongest reasons against it, what I may have missed, and what would change your mind." },
  { t: "Find work to automate", p: "Here is what I do in a normal week: [list]. Which tasks repeat, follow clear steps and are easy to check? Rank them by time saved." },
  { t: "Study with a tutor", p: "Teach me [topic] in small steps. After each step, ask me one question and wait for my answer. Correct me kindly." },
];
const days = [
  "Pick one assistant from the tools above. Ask it about something you already know well, and notice where it is wrong.",
  "Try the first two prompts with a real topic and real notes from your week.",
  "Start Elements of AI. One chapter is enough.",
  "Ask Perplexity a work question. Open every source and check that it says what the answer claims.",
  "List your weekly tasks and run the \"Find work to automate\" prompt.",
  "Build the small automation below. It is fine if it breaks the first time.",
  "Write down what saved you time. Keep two habits and drop the rest.",
];

// Our own guides that go with each part. A post that is not published is left out, so there are no dead links.
const guides = {
  courses: ["what-is-an-ai-agent", "how-to-become-an-ai-engineer"],
  tools: ["chatgpt-vs-claude-vs-gemini-vs-perplexity", "how-to-use-notebooklm"],
  prompts: ["chatgpt-custom-instructions", "ai-hallucinations"],
  build: ["n8n-ai-email-assistant", "n8n-pricing"],
  safety: ["ai-policy-template"],
};

function ReadNext({ part }: { part: keyof typeof guides }) {
  const posts = guides[part].map((slug) => allPosts().find((p) => p.slug === slug)).filter((p) => p !== undefined);
  if (!posts.length) return null;
  return (
    <div className="kit-next">
      <b>{part === "build" ? "Want every step in detail?" : "Read next"}</b>
      {posts.map((p) => <Link key={p.slug} href={p.url}>{p.title}</Link>)}
    </div>
  );
}

export default function StarterKit() {
  return (
    <>
      <SiteHeader current="/starter-kit" />
      <main id="main" className="kit oj-wrap">
        <header className="kit-head">
          <h1>Your free <span>AI starter kit.</span></h1>
          <p className="kit-lead">Six free courses, six tools, six prompts and a plan for your first week. Start with one thing, not all of it.</p>
          <nav className="kit-jump" aria-label="In this kit"><a href="#courses">Courses</a><a href="#tools">Tools</a><a href="#prompts">Prompts</a><a href="#week">First week</a><a href="#build">First automation</a></nav>
        </header>
        <section id="courses">
          <h2>Free courses worth your time</h2>
          <p>All of them can be started for free. Certificates change, so check each site.</p>
          <div className="kit-grid">{courses.map((c) => <a key={c.t} className="kit-card" href={c.u} target="_blank" rel="noopener"><small>{c.by} · {c.l}</small><b>{c.t}</b><span>{c.d}</span></a>)}</div>
          <ReadNext part="courses" />
        </section>
        <section id="tools">
          <h2>Tools to start with</h2>
          <p>Each has a free way to begin. You don&apos;t need a paid plan in week one.</p>
          <div className="kit-grid">{tools.map((c) => <a key={c.t} className="kit-card" href={c.u} target="_blank" rel="noopener"><svg aria-hidden="true" width="30" height="30"><use href={`/sprites/tools.svg#${c.i}`} /></svg><b>{c.t}</b><span>{c.d}</span></a>)}</div>
          <ReadNext part="tools" />
        </section>
        <ProductCard small={false} />
        <section id="prompts">
          <h2>Six prompts to copy</h2>
          <p>Replace the [brackets] with your own words. More detail gives a better answer.</p>
          <div className="kit-grid">{prompts.map((c) => <div key={c.t} className="kit-card kit-prompt"><b>{c.t}</b><p>{c.p}</p></div>)}</div>
          <ReadNext part="prompts" />
        </section>
        <section id="week">
          <h2>Your first seven days</h2>
          <ol className="kit-days">{days.map((d, i) => <li key={d}><b>Day {i + 1}</b><span>{d}</span></li>)}</ol>
          <FollowLine text="Learning this week? Follow me for short AI videos" />
        </section>
        <section id="build">
          <h2>Your first automation</h2>
          <p>A new email comes in, AI writes a draft, and you decide what gets sent.</p>
          <ol className="kit-steps">
            <li>Open n8n and create a new workflow.</li>
            <li>Add a Gmail trigger that runs when a new email arrives. Limit it to one label while you test.</li>
            <li>Add an AI step. Ask it to summarise the email in two lines and draft a polite reply.</li>
            <li>Add a Gmail step that saves the reply as a draft. Do not let it send on its own.</li>
            <li>Send yourself three test emails and read every draft before you trust it.</li>
          </ol>
          <ReadNext part="build" />
        </section>
        <section>
          <h2>Never share these with an AI tool</h2>
          <p>Passwords, bank details, customer records or anything you signed an agreement to keep private. When in doubt, leave it out.</p>
          <ReadNext part="safety" />
        </section>
        <section id="next">
          <h2>Ready for more than a kit?</h2>
          <p>Learn to build it with other people, or have it built for your business.</p>
          <div className="kit-duo"><CommunityOffer from="starter-kit" /><LabsOffer from="starter-kit" /></div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
