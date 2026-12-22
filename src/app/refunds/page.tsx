import LegalPage from "@/components/legal/LegalPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Refund Policy | Om Jade", description: "How refunds work for Om Jade digital products on Gumroad, Modern AI Society memberships on Skool and Jade AI Labs projects, and how to ask for one.", path: "/refunds" });

export default function Refunds() {
  return (
    <LegalPage
      title="Refund Policy"
      path="/refunds"
      updated="22 December 2026"
      intro="If something you bought doesn't do what it says, you should get your money back. Here is how that works."
      sections={[
        { h: "Digital products (Gumroad)", p: [`If a product doesn't work as described, email ${site.email} within 14 days of buying with your receipt and what went wrong. If it can't be fixed quickly, you get a full refund to your original payment method through Gumroad.`] },
        { h: "Modern AI Society membership (Skool)", p: ["You can cancel any time in Skool, and you won't be charged again. Payments already made for the current month or year are not refunded part-way, except where the law requires it. If you were charged by mistake, email us and we will put it right."] },
        { h: "Jade AI Labs projects", p: ["The free AI audit costs nothing. Paid projects follow the payment and refund terms in the written agreement for that project."] },
        { h: "How to ask", p: [`Email ${site.email} with the email address you bought with and your order number. We reply within two working days.`] },
      ]}
    />
  );
}
