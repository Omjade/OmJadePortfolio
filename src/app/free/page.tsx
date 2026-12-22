import { notFound } from "next/navigation";
import Page from "@/designs/free/Page";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, graph, pageMeta, website } from "@/lib/seo";
import { absolute } from "@/lib/site";
import { live } from "@/lib/sections";
import "@/designs/post/post.css";
import "@/designs/free/responsive.css";

export const metadata = pageMeta({
  title: "Free AI Library: Courses, Roadmaps and Tutorials",
  description: "Learn AI for free: plain-English guides to the words you keep hearing, learning roadmaps for students, creators, founders and developers, and tutorials.",
  path: "/free",
});

const open = () => live.free || process.env.NODE_ENV !== "production" || process.env.SHOW_DRAFTS === "1";

export default function Free() {
  if (!open()) notFound();
  return (
    <>
      <JsonLd data={graph({ "@type": "CollectionPage", "@id": absolute("/free#page"), url: absolute("/free"), name: "Free AI Library", isPartOf: { "@id": website["@id"] } }, breadcrumbs([{ name: "Free AI library", path: "/free" }]))} />
      <SiteHeader current="/free" />
      <main id="main">
        <Page />
      </main>
      <SiteFooter />
    </>
  );
}
