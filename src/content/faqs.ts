// Questions shown on the community and product pages. The same list fills the page and its structured data.
import { offers } from "@/lib/site";

export type QA = { q: string; a: string };

export const communityFaq: QA[] = [
  { q: "Do I need to know how to code?", a: "No. Most tracks need no code at all. The Build with AI and Automation and Agents tracks start from zero and use no-code tools first." },
  { q: "What happens right after I join?", a: "You open the Start Here lesson, pick your track and read today's AI brief. Your first quick win is in the first lesson." },
  { q: "Can I cancel?", a: "Yes, any time from your Skool settings. If you cancel, you lose the founding price; rejoining later uses the price at that time." },
  ...(offers.community.trial ? [{ q: "Is there a free trial?", a: "During launch weeks there is a 7-day free trial. The free 7-day course and the free daily brief are always open on the website." }] : []),
  { q: "Is it only for India?", a: "No. Modern AI Society is global and in English, with one price for every country." },
  { q: "Is this the same as Jade AI Labs?", a: "No. Modern AI Society teaches you to do it yourself. Jade AI Labs is Om's agency that builds AI systems for businesses." },
];

// By product address (/store/<slug>).
export const productFaq: Record<string, QA[]> = {
  "claude-video-editing-skills": [
    { q: "Can Claude edit videos?", a: "Yes. With these skills and code execution, Claude transcribes your video, cuts pauses and filler words, adds captions and graphics, mixes sound effects and renders a finished MP4." },
    { q: "What do I need?", a: "An AI assistant that supports Agent Skills and can run code, like Claude Code or the Claude desktop app with code execution, plus free tools: ffmpeg and Python 3.10+." },
    { q: "Does it add music?", a: "No. It adds sound design and leaves headroom so you can add your own licensed music." },
    { q: "Can I use it for client videos?", a: "Yes, for unlimited personal and client videos. Resale or redistribution of the files is not allowed." },
    { q: "Can I get a refund?", a: "No. It is an instant download, so all sales are final. If a file is missing or won't open, email me and I'll send you a working copy." },
  ],
};
