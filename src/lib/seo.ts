import type { Metadata } from "next";
import { absolute, sameAs, site } from "@/lib/site";

type PageSeo = {
  title: string;
  description: string;
  path: string;
  imageAlt?: string; image?: string;
  noindex?: boolean;
  type?: "website" | "article" | "profile";
};

// Every page gets its own title, description, canonical address and share card.
export function pageMeta({ title, description, path, image = "/og/default.png", imageAlt, noindex, type = "website" }: PageSeo): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt ?? title }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type, url: path, siteName: site.name, title, description, locale: "en_US", images },
    twitter: { card: "summary_large_image", title, description, creator: "@omjade2854", images: images.map((i) => i.url) },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}

const personId = `${site.productionUrl}/#person`;
const orgId = `${site.productionUrl}/#organization`;
const websiteId = `${site.productionUrl}/#website`;

export const person = {
  "@type": "Person",
  "@id": personId,
  name: site.name,
  alternateName: [site.legalName, "omjade"],
  url: absolute("/"),
  image: absolute("/images/om-jade-portrait.jpg"),
  jobTitle: "Agentic AI Engineer",
  description: site.oneLine,
  email: `mailto:${site.email}`,
  address: { "@type": "PostalAddress", addressLocality: site.location.city, addressCountry: site.location.country },
  alumniOf: { "@type": "CollegeOrUniversity", name: "K.K. Wagh Institute of Engineering Education and Research, Nashik" },
  knowsAbout: ["Generative AI", "Agentic AI", "AI agents", "AI automation", "Machine Learning", "Data Science", "Data Engineering", "LLM applications", "RAG"],
  sameAs: [...sameAs],
};

export const organization = {
  "@type": "Organization",
  "@id": orgId,
  name: site.name,
  url: absolute("/"),
  logo: absolute("/logos/omjade-icon-o.png"),
  founder: { "@id": personId },
  sameAs: [...sameAs],
};

export const website = {
  "@type": "WebSite",
  "@id": websiteId,
  name: site.name,
  url: absolute("/"),
  publisher: { "@id": orgId },
  inLanguage: "en",
};

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absolute(it.path),
    })),
  };
}

export const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
export { personId, orgId, websiteId };

// Delivery and refunds for things sold online, as Google's product data asks. Both must match /refunds:
// nothing is posted, so delivery is free and instant, and sales are final. Ratings go in only when real buyers gave them.
const soldIn = ["US", "GB", "CA", "AU", "IN", "AE", "SG", "DE"];
const noDays = { "@type": "QuantitativeValue", minValue: 0, maxValue: 0, unitCode: "DAY" };
export const digitalSale = {
  shippingDetails: {
    "@type": "OfferShippingDetails",
    shippingRate: { "@type": "MonetaryAmount", value: 0, currency: "USD" },
    shippingDestination: soldIn.map((addressCountry) => ({ "@type": "DefinedRegion", addressCountry })),
    deliveryTime: { "@type": "ShippingDeliveryTime", handlingTime: noDays, transitTime: noDays },
  },
  hasMerchantReturnPolicy: { "@type": "MerchantReturnPolicy", applicableCountry: soldIn, returnPolicyCategory: "https://schema.org/MerchantReturnNotPermitted", merchantReturnLink: absolute("/refunds") },
};

export const faqLd = (items: { q: string; a: string }[]) => ({ "@type": "FAQPage", mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) });
