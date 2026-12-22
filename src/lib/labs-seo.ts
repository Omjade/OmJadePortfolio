import { countries } from "@/content/labs";
import { absolute, site } from "@/lib/site";
import { personId } from "@/lib/seo";

export const labsId = `${site.productionUrl}/labs#organization`;
// Jade AI Labs as a business, with every country and city it serves.
export const labsOrg = {
  "@type": "ProfessionalService",
  "@id": labsId,
  name: "Jade AI Labs",
  url: absolute("/labs"),
  logo: absolute("/logos/jade-ai-labs-wordmark.png"),
  image: absolute("/og/labs.png"),
  description: "Jade AI Labs is a global AI agency that builds custom AI solutions around each client's use case, end to end, including AI agents, automation, consulting, software development and AI content systems.",
  founder: { "@id": personId, "@type": "Person", name: "Om Jade", url: absolute("/about") },
  address: { "@type": "PostalAddress", addressCountry: site.location.country },
  contactPoint: { "@type": "ContactPoint", contactType: "sales", url: absolute("/labs/contact") },
  areaServed: countries.flatMap((c) => [{ "@type": "Country", name: c.name }, ...c.cities.filter((x) => x !== c.name).map((x) => ({ "@type": "City", name: x }))]),
};
export { faqLd } from "@/lib/seo";
