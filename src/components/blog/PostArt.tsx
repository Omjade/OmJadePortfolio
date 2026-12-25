import BrandIcon, { type Brand } from "@/components/BrandIcon";
import "./post-art.css";

// One small drawing per blog post, so a card shows what the post is about. Logos are the companies' own marks.
// Numbers never appear here: a drawing can't carry its source.
type Tone = "lime" | "dark" | "green" | "paper" | "white";
type Logo = [Brand, string];
type Art = { tone: Tone; logos?: Logo[] } & (
  | { vs: [Logo, Logo] }
  | { chips: string[]; note?: string }
  | { code: string[]; file: string }
  | { flow: string[] }
  | { chat: [string, string] }
  | { list: string[]; head: string }
  | { bars: number[]; label: string }
  | { word: string; sub: string }
);

const claude: Logo = ["claude", "#D97757"];
const gpt: Logo = ["openai", "#0E0E0E"];
const art: Record<string, Art> = {
  "what-are-ai-tokens": { tone: "lime", chips: ["What", " are", " AI", " tok", "ens", "?"], note: "One question, six pieces" },
  "agentic-ai-vs-generative-ai": { tone: "dark", chat: ["Write the email", "Written, sent and booked"] },
  "what-is-vibe-coding": { tone: "white", chat: ["Make me a booking page", "Done. Want to try it?"] },
  "what-is-rag-in-ai": { tone: "green", flow: ["Question", "Find pages", "Answer"] },
  "ai-hallucinations": { tone: "paper", list: ["Sounds right", "Has a source", "Source says it"], head: "Is it true?" },
  "ai-chatbot-for-small-business": { tone: "green", chat: ["Do you open on Sunday?", "Yes, 10 to 4. Book a table?"], logos: [["whatsapp", "#128C4A"]] },
  "ai-policy-template": { tone: "paper", list: ["Allowed tools", "Data we never share", "Who checks the work"], head: "Our AI policy" },
  "ai-roi": { tone: "lime", word: "Gain vs cost", sub: "Is the AI paying for itself?" },
  "ai-appointment-scheduling": { tone: "white", chips: ["9:00", "9:30", "10:00", "10:30", "11:00", "11:30"], note: "Booked while you work" },
  "ai-lead-generation": { tone: "dark", flow: ["Find", "Score", "Reply"] },
  "claude-code-pricing": { tone: "paper", list: ["Subscription", "Pay as you go", "Team seats"], head: "Which plan?", logos: [claude] },
  "is-chatgpt-plus-worth-it": { tone: "lime", word: "Free or Plus?", sub: "Work it out in two minutes", logos: [gpt] },
  "claude-code-vs-cursor": { tone: "dark", vs: [claude, ["cursor", "#0E0E0E"]] },
  "n8n-vs-zapier": { tone: "white", vs: [["n8n", "#EA4B71"], ["zapier", "#FF4F00"]], logos: [["make", "#6D00CC"]] },
  "n8n-pricing": { tone: "lime", list: ["Starter", "Pro", "Self-hosted"], head: "Which n8n?", logos: [["n8n", "#EA4B71"]] },
  "elevenlabs-pricing": { tone: "white", flow: ["Script", "Credits", "Voice"], logos: [["elevenlabs", "#0E0E0E"]] },
  "higgsfield-ai-pricing": { tone: "dark", flow: ["Plan", "Credits", "One clip"] },
  "notebooklm-vs-chatgpt": { tone: "green", vs: [["notebooklm", "#0E0E0E"], gpt] },
  "how-to-use-notebooklm": { tone: "lime", flow: ["Add files", "Ask", "Check"], logos: [["notebooklm", "#0E0E0E"]] },
  "chatgpt-custom-instructions": { tone: "white", list: ["Who I am", "How to answer", "What to avoid"], head: "Remember this", logos: [gpt] },
  "how-to-build-an-mcp-server": { tone: "dark", flow: ["AI app", "Server", "Your data"], logos: [["modelcontextprotocol", "#0E0E0E"]] },
  "how-to-build-an-ai-agent": { tone: "green", code: ["think()", "use_tool()", "check()", "done"], file: "agent.js", logos: [["n8n", "#EA4B71"]] },
  "how-to-use-claude-code": { tone: "paper", code: ["cd my-project", "claude", "> Plan it first"], file: "Terminal", logos: [claude] },
  "ai-engineer-salary": { tone: "green", bars: [38, 52, 68, 86], label: "Junior to lead" },
  "ai-engineer-interview-questions": { tone: "white", chat: ["When would you not use RAG?", "When the text already fits."] },
  "entry-level-ai-jobs": { tone: "lime", list: ["Data annotator", "AI support", "Junior automation"], head: "Now hiring?" },
  "best-ai-certifications": { tone: "paper", word: "Worth the exam?", sub: "Certificates, checked one by one" },
  "ai-automation-specialist": { tone: "dark", flow: ["Map", "Build", "Maintain"], logos: [["n8n", "#EA4B71"], ["zapier", "#FF4F00"]] },
  "claude-md-file": { tone: "lime", code: ["# Rules", "- Run the tests", "- No dead links"], file: "CLAUDE.md", logos: [claude] },
  "claude-code-best-practices": { tone: "white", list: ["Plan", "Build", "Check", "Commit"], head: "One job, in order", logos: [claude] },
  "claude-code-hooks": { tone: "dark", flow: ["Edit", "Hook", "Checked"], logos: [claude] },
  "claude-code-subagents": { tone: "green", chips: ["Main session", "Research", "Tests", "Review"], note: "Separate jobs, one result", logos: [claude] },
  "nextjs-seo": { tone: "paper", code: ["title", "description", "sitemap", "schema"], file: "page.tsx", logos: [["nextdotjs", "#0E0E0E"]] },
};

export const hasArt = (slug?: string): slug is string => !!slug && slug in art;

const Mark = ({ logo, size }: { logo: Logo; size: number }) => <span style={{ color: logo[1] }}><BrandIcon name={logo[0]} size={size} /></span>;

function Drawing({ a }: { a: Art }) {
  if ("vs" in a) return <div className="pa-vs"><Mark logo={a.vs[0]} size={34} /><em>vs</em><Mark logo={a.vs[1]} size={34} /></div>;
  if ("chips" in a) return <div className="pa-chips"><div>{a.chips.map((c, i) => <b key={i}>{c.trim()}</b>)}</div>{a.note && <small>{a.note}</small>}</div>;
  if ("code" in a) return <div className="pa-code"><small>{a.file}</small>{a.code.map((l) => <code key={l}>{l}</code>)}</div>;
  if ("flow" in a) return <div className="pa-flow">{a.flow.map((s) => <b key={s}>{s}</b>)}</div>;
  if ("chat" in a) return <div className="pa-chat"><b>{a.chat[0]}</b><b>{a.chat[1]}</b></div>;
  if ("list" in a) return <div className="pa-list"><strong>{a.head}</strong>{a.list.map((l) => <span key={l}>{l}</span>)}</div>;
  if ("bars" in a) return <div className="pa-bars"><div>{a.bars.map((h) => <i key={h} style={{ height: `${h}%` }} />)}</div><small>{a.label}</small></div>;
  return <div className="pa-word"><strong>{a.word}</strong><small>{a.sub}</small></div>;
}

export default function PostArt({ slug }: { slug: string }) {
  const a = art[slug];
  return (
    <div className={`th pa pa-${a.tone}`} aria-hidden="true">
      <Drawing a={a} />
      {a.logos && <div className="pa-logos">{a.logos.map((l) => <Mark key={l[0]} logo={l} size={20} />)}</div>}
    </div>
  );
}
