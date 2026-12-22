import Page from "@/designs/portfolio/Page";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, graph, organization, pageMeta, person, website } from "@/lib/seo";
import { absolute } from "@/lib/site";

export const metadata = pageMeta({
  title: "Om Jade Portfolio: Generative AI Engineer Projects",
  description:
    "The portfolio of Om Jade, Generative AI Engineer: selected AI and data projects, work experience, education, skills, published research and resume.",
  path: "/portfolio",
  image: "/og/portfolio.png",
  type: "profile",
});

export default function Route() {
  return (
    <>
      <JsonLd
        data={graph(
          { ...person, jobTitle: "Generative AI Engineer" },
          organization,
          website,
          { "@type": "ProfilePage", "@id": absolute("/portfolio#page"), url: absolute("/portfolio"), name: "Om Jade Portfolio", mainEntity: { "@id": person["@id"] }, isPartOf: { "@id": website["@id"] } },
          breadcrumbs([{ name: "Portfolio", path: "/portfolio" }]),
        )}
      />
      <Page />
    </>
  );
}
