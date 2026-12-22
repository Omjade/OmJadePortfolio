// Om's real Shorts, shown on Home. To refresh: change the ids, save each thumbnail as
// public/videos/<id>.jpg (720x1280) and run npm run images.
export const videos = [
  { id: "sGG6HBx_6p0", title: "Fix your AI agent today" },
  { id: "FYwqhiNiIgk", title: "AI software factory: how Stripe ships 1,300 PRs a week" },
  { id: "UmZe5P3-td4", title: "Skydive in ChatGPT: a new way of using your computer" },
  { id: "WOnyqO4Wzak", title: "5 free AI certifications" },
  { id: "wmoC26DaqF0", title: "How the IShowSpeed robot really copied him" },
  { id: "hJxpvY_lkXc", title: "GPT 6.3 Astra is insane" },
];
export const videoUrl = (id: string) => `https://www.youtube.com/shorts/${id}`;
