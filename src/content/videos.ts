// Om's reels. The film plays on this site: public/videos/reels/<id>.mp4 with <id>.jpg (1080x1920) as its cover.
// To add one: put both files there, add a line at the top here, then run npm run images.
// "about" picks the reel that fits a blog post (see categories in taxonomy.ts).
export type Reel = { id: string; title: string; seconds: number; about: string[] };
export const reels: Reel[] = [
  { id: "ishowspeed-robot", title: "How the IShowSpeed robot really copied him", seconds: 93, about: ["learn"] },
  { id: "chatgpt-skydive", title: "Skydive in ChatGPT: a new way of using your computer", seconds: 44, about: ["tools"] },
  { id: "nano-banana-3", title: "Nano Banana 3: photo edits in one tap", seconds: 59, about: ["tools", "learn"] },
  { id: "github-repos-for-agents", title: "3 GitHub repos your AI agent needs", seconds: 38, about: ["tutorials", "learn"] },
  { id: "ai-software-factory", title: "AI software factory: how Stripe ships 1,300 PRs a week", seconds: 33, about: ["business"] },
  { id: "free-ai-certificates", title: "5 free AI certificates that matter", seconds: 10, about: ["careers"] },
  { id: "ai-edited-this", title: "AI edited this entire reel", seconds: 24, about: ["build"] },
  { id: "vibe-coded-app-leak", title: "The vibe-coded app that leaked 1.5M keys", seconds: 42, about: ["build", "tutorials"] },
  { id: "computers-in-space", title: "1 million computers in space", seconds: 53, about: ["learn"] },
];
export const reelCover = (id: string) => `/videos/reels/${id}.jpg`;
export const reelFilm = (id: string) => `/videos/reels/${id}.mp4`;
export const reelFor = (category: string) => reels.find((r) => r.about.includes(category)) ?? reels[0];
