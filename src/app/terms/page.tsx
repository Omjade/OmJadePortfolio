import LegalPage from "@/components/legal/LegalPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Terms of Use | Om Jade", description: "The terms for using omjade.com: free resources, guides and news, content ownership, links to other services, digital products and memberships.", path: "/terms" });

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      path="/terms"
      updated="22 December 2026"
      intro="By using omjade.com you agree to these terms. They are written to be read, so please do."
      sections={[
        { h: "Using the site", p: ["You may read, share links to and learn from everything on the site. Please don't copy whole articles, guides or products to republish or sell them, and don't try to break, overload or scrape the site."] },
        { h: "Information, not professional advice", p: ["Guides, news and tutorials explain AI in plain words and are checked carefully, but they are general information. They are not legal, financial, medical or security advice. AI tools change quickly, so test things yourself before relying on them."] },
        { h: "Content ownership", p: ["Text, videos, designs and products on the site belong to Om Jade unless marked otherwise. Product names and logos of other companies belong to their owners and are mentioned only to describe them."] },
        { h: "Other services", p: ["Some links lead to services run by others, such as Gumroad (products), Skool (community), Cal.com (bookings), YouTube and Instagram. Their own terms apply there. We are not responsible for their content or availability."] },
        { h: "Purchases and memberships", p: ["Digital products are sold through Gumroad and community memberships through Skool. Prices are in US dollars. Refunds are covered by the Refund Policy."] },
        { h: "Jade AI Labs projects", p: ["Work for businesses through Jade AI Labs is covered by a separate written agreement for each project."] },
        { h: "Liability", p: ["The site and free resources are provided as they are. To the extent the law allows, Om Jade is not liable for indirect losses from using the site or free resources. Nothing here limits rights you have by law."] },
        { h: "Changes and contact", p: [`These terms may be updated; the date at the top shows the latest version. These terms are governed by the laws of India. Questions: ${site.email}.`] },
      ]}
    />
  );
}
