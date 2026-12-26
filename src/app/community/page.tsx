import Page from "@/designs/community/Page";
import { communityFaq } from "@/content/faqs";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, digitalSale, faqLd, graph, organization, pageMeta, personId } from "@/lib/seo";
import { absolute, offers, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "AI Community to Learn and Build AI | Modern AI Society",
  description: "Modern AI Society is an online AI community on Skool. Learn AI tools, automation and agents step by step, with help. Founding price: $6 a month for life.",
  path: "/community",
  image: "/og/community.png",
});

export default function Community() {
  const c = offers.community;
  const offer = (name: string, price: number, unitCode: string) => ({ "@type": "Offer", name, price, priceCurrency: "USD", url: absolute("/community#join"), availability: "https://schema.org/InStock", priceSpecification: { "@type": "UnitPriceSpecification", price, priceCurrency: "USD", unitCode, billingDuration: 1 }, ...digitalSale });
  return (
    <>
      <JsonLd
        data={graph(
          organization,
          { "@type": "Organization", "@id": `${site.productionUrl}/community#organization`, name: c.name, url: absolute("/community"), logo: absolute("/logos/modern-ai-society-icon-mas.png"), sameAs: [site.social.skool], founder: { "@id": personId }, areaServed: "Worldwide" },
          { "@type": "Product", name: `${c.name} membership`, description: "Online AI community and learning tracks on Skool.", image: absolute("/og/community.png"), brand: { "@type": "Brand", name: c.name }, offers: [offer("Monthly founding membership", c.monthly, "MON"), offer("Yearly founding membership", c.yearly, "ANN")] },
          faqLd(communityFaq),
          breadcrumbs([{ name: "Modern AI Society", path: "/community" }]),
        )}
      />
      <SiteHeader current="/community" cta={{ label: "Join the community", href: "/community#join" }} />
      <main id="main"><Page /></main>
      <SiteFooter />
    </>
  );
}
