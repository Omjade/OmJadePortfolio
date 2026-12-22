import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import { LabsShell } from "@/components/labs/LabsKit";
import { CountryView, IndustryView, ServiceView } from "@/components/labs/LabsViews";
import { countries, getCountry, getIndustry, getService, industries, services } from "@/content/labs";
import { faqLd, labsId, labsOrg } from "@/lib/labs-seo";
import { breadcrumbs, graph, pageMeta } from "@/lib/seo";
import { absolute } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => [...services, ...industries, ...countries].map((x) => ({ slug: x.slug }));
const find = (slug: string) => getService(slug) ?? getIndustry(slug) ?? getCountry(slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const x = find((await params).slug);
  return x ? pageMeta({ title: x.seoTitle, description: x.description, path: `/labs/${x.slug}`, image: "/og/labs.png" }) : {};
}

export default async function LabsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = getService(slug), i = getIndustry(slug), c = getCountry(slug);
  const x = s ?? i ?? c;
  if (!x) notFound();
  const hub = s ? { name: "Services", path: "/labs/services" } : i ? { name: "Industries", path: "/labs/industries" } : { name: "Locations", path: "/labs/locations" };
  return (
    <>
      <JsonLd
        data={graph(
          labsOrg,
          {
            "@type": "Service",
            name: s ? s.name : i ? `AI agents and automation for ${i.name}` : `AI automation agency ${c!.place}`,
            serviceType: x.keyword,
            description: x.description,
            url: absolute(`/labs/${x.slug}`),
            provider: { "@id": labsId },
            areaServed: c ? [{ "@type": "Country", name: c.name }, ...c.cities.map((n) => ({ "@type": "City", name: n }))] : countries.map((n) => ({ "@type": "Country", name: n.name })),
          },
          faqLd(x.faq),
          breadcrumbs([{ name: "Jade AI Labs", path: "/labs" }, hub, { name: x.name, path: `/labs/${x.slug}` }]),
        )}
      />
      <LabsShell current={hub.path}>{s ? <ServiceView s={s} /> : i ? <IndustryView x={i} /> : <CountryView c={c!} />}</LabsShell>
    </>
  );
}
