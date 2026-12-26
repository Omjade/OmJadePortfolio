import LegalPage from "@/components/legal/LegalPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Refund Policy | Om Jade", description: "Digital products on Gumroad are final sale and Modern AI Society memberships can be cancelled any time. See how it works and how to get help with a purchase.", path: "/refunds" });

export default function Refunds() {
  return (
    <LegalPage
      title="Refund Policy"
      path="/refunds"
      updated="26 December 2026"
      intro="Digital products are final sale. Memberships can be cancelled any time. Here is how each one works."
      sections={[
        { h: "Digital products (Gumroad)", p: ["Digital products are downloaded straight away, so all sales are final and there are no refunds. Gumroad, which handles the payment, also treats purchases as final. Please read the product page and check what you need before you buy.", `If a file is missing or won't open, email ${site.email} with your receipt and we will send you a working copy. If the law where you live gives you a right to a refund, you keep that right.`] },
        { h: "Modern AI Society membership (Skool)", p: ["You can cancel any time in Skool, and you won't be charged again. Payments already made for the current month or year are not refunded part-way, except where the law requires it. If you were charged by mistake, email us and we will put it right."] },
        { h: "Jade AI Labs projects", p: ["The free AI audit costs nothing. Paid projects follow the payment and refund terms in the written agreement for that project."] },
        { h: "How to get help", p: [`Email ${site.email} with the email address you bought with and your order number. We reply within two working days.`] },
      ]}
    />
  );
}
