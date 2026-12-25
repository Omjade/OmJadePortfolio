import { featuredProduct, joinMonthly } from "@/lib/site";

// Dot: the lime dot from the logo, peeking over one small button. One joke and one next step per section.
// The next step follows each blog topic's goal in taxonomy.ts, so Dot and the page ask for the same thing.
// Lines are jokes, never claims or numbers. Pages where someone is writing, booking or reading legal text stay without it.
export type Look = "sprout" | "glasses" | "paperhat" | "hardhat" | "headphones" | "tag";
type Scene = { look: Look; lines: string[]; label: string; href: string; labs?: boolean; high?: boolean }; // high: first peek higher up, where the page has something near its edge

const scenes: [RegExp, Scene][] = [
  [/^\/$/, { look: "sprout", lines: ["Psst. I'm the dot from the logo.", "I hop so you'll notice the free stuff."], label: "Get the free kit", href: "/starter-kit" }],
  [/^\/about$/, { look: "sprout", lines: ["That's my human up there."], label: "Say hello", href: "/contact" }],
  [/^\/news(\/|$)/, { look: "paperhat", lines: ["You blinked. AI launched something.", "I read the news so you can nap."], label: "Get it weekly", href: "/#newsletter", high: true }],
  [/^\/blog\/business(\/|$)/, { look: "hardhat", lines: ["Still copying that by hand? Ouch.", "Give the boring job to a robot."], label: "Free AI audit", href: "/labs/book" }],
  // guides close to the skills pack, then tools and careers readers (they compare, so the free kit comes first)
  [/^\/blog\/(build(\/|$)|[\w-]+\/edit-reels-with-claude$)/, { look: "tag", lines: ["Editing reels at midnight again?"], label: "See the skills pack", href: `/store/${featuredProduct.slug}` }],
  [/^\/blog(\/(tools|careers)(\/|$)|$)/, { look: "glasses", lines: ["So many tabs. Take one kit instead.", "I put my glasses on for this one."], label: "Get the free kit", href: "/starter-kit" }],
  [/^\/blog\//, { look: "glasses", lines: ["Reading counts. Building counts double.", "Stuck? Same. Let's ask someone."], label: "Build with us", href: "/community" }],
  [/^\/starter-kit$/, { look: "glasses", lines: ["One thing at a time. I'm only a dot."], label: "Learn with others", href: "/community" }],
  [/^\/community$/, { look: "headphones", lines: ["Learning alone? Even robots have group chats."], label: "Join the builders", href: joinMonthly, high: true }],
  [/^\/store$/, { look: "tag", lines: ["Editing reels at midnight again?"], label: "See the skills pack", href: `/store/${featuredProduct.slug}` }],
  [/^\/store\/[\w-]+$/, { look: "tag", lines: ["Not ready to buy? Start free. I won't sulk."], label: "Get the free kit", href: "/starter-kit" }],
  [/^\/labs(?!\/(book|contact))(\/|$)/, { look: "hardhat", lines: ["Which job do you hate most? We'll take it.", "Hard hat on. What are we building?", "Your inbox called. It needs a break."], label: "Tell us your idea", href: "/labs/contact", labs: true }],
];

export function sceneFor(path: string) {
  const s = scenes.find(([re]) => re.test(path))?.[1];
  if (!s) return null;
  // the same page always gets the same line
  const n = [...path].reduce((a, c) => a + c.charCodeAt(0), 0);
  return { ...s, line: s.lines[n % s.lines.length] };
}
