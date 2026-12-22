import Page from "@/designs/links/Page";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Om Jade: Links",
  description: "Om Jade's links: free AI resources, the weekly email, the Claude Video Editing Skills Pack, YouTube and brand partnerships.",
  path: "/links",
  noindex: true,
});

export default function Route() {
  return (
    <main id="main">
      <Page />
    </main>
  );
}
