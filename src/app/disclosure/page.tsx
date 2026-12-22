import LegalPage from "@/components/legal/LegalPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Affiliate and Sponsorship Disclosure | Om Jade", description: "How Om Jade handles affiliate links, sponsored content and his own products, so you always know when there is a commercial interest.", path: "/disclosure" });

export default function Disclosure() {
  return (
    <LegalPage
      title="Affiliate and Sponsorship Disclosure"
      path="/disclosure"
      updated="22 December 2026"
      intro="You should always know when there is money involved in a recommendation. This page explains how that works on omjade.com."
      sections={[
        { h: "Affiliate links", p: ["Some links to tools may be affiliate links. If you buy through one, Om Jade may earn a small commission at no extra cost to you. Pages with affiliate links say so near the top. Tools are recommended because they were tested and found useful, never only because of a commission."] },
        { h: "Sponsored content", p: ["Paid brand partnerships are clearly labelled as sponsored or as a paid partnership, on the site and on social media, as advertising rules in India, the US, the UK and the EU require. Brands do not get to approve opinions."] },
        { h: "Own products", p: ["Om Jade sells his own products (such as the Claude Video Editing Skills Pack), runs Modern AI Society and owns Jade AI Labs. When these are mentioned, it is his own business."] },
        { h: "Questions", p: [`Ask any time: ${site.email}.`] },
      ]}
    />
  );
}
