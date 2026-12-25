import LegalPage from "@/components/legal/LegalPage";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMeta({ title: "Privacy Policy | Om Jade", description: "What omjade.com collects and why, which services process it, how long it is kept, and how to unsubscribe, get a copy of your data or have it deleted.", path: "/privacy" });

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      path="/privacy"
      updated="25 December 2026"
      intro={`This page explains what omjade.com collects, why, and what you can do about it. The site is run by Om Jade, based in ${site.location.city}, India. Questions: ${site.email}.`}
      sections={[
        { h: "What we collect", p: [{ list: [
          "Your email address, and your name if you give it, when you sign up for an email or send a message.",
          "What you write in the contact form, and the company and link if you add them.",
          "Which page and form you used, and campaign tags in the link you followed (for example utm_source), so we know which pages help. A form also sends the first page you opened on that visit and the site you came from.",
          "A record of what you agreed to and when (consent record).",
          "Anonymous visit counts: the page, the site you came from, the country, the kind of device, and clicks on outside links and on buttons that lead to our offers. We do not store your IP address or give you an ID, so a visit can't be linked to you. If your browser sends a Global Privacy Control signal, we count nothing.",
          "Bookings and purchases made through Cal.com, Gumroad or Skool, so all your requests are in one place.",
        ] }, "We do not collect payment card details. Payments happen on Gumroad or Skool."] },
        { h: "Why we use it", p: [{ list: [
          "To send the emails you asked for (the starter kit, the weekly email, the daily brief, the 7-day course).",
          "To reply to your message and confirm we received it.",
          "To deliver what you bought or booked, and to help if something goes wrong.",
          "To understand which pages and forms work, in total numbers.",
        ] }, "We never sell your data or share it for other people's marketing."] },
        { h: "Who processes it for us", p: ["These services store or send data on our behalf:", { list: [
          "Vercel (website hosting)", "Neon (database)", "Kit (email list)", "Resend (form and notification emails)",
          "Plausible (visit statistics without cookies or personal data, when switched on)", "Cloudflare Turnstile (spam check)",
          "Cal.com (bookings)", "Gumroad (digital product sales)", "Skool (community membership)",
        ] }, "Some of these are outside India, the EU or the UK. They are used under their standard data protection terms."] },
        { h: "Cookies", p: ["The public site uses no tracking or advertising cookies, so there is no cookie banner. Our visit statistics use no cookies and no visitor ID. The only cookie is a sign-in cookie for the site owner's private dashboard. Services you visit from the site, such as Gumroad or Skool, have their own policies."] },
        { h: "How long we keep it", p: ["Email signups are kept until you unsubscribe or ask us to delete them. Messages are kept for up to two years so we can follow up, then deleted. Visit counts are deleted after 14 months. Purchase records are kept as long as tax law requires."] },
        { h: "Your choices and rights", p: [{ list: [
          "Unsubscribe from any email in one click using the link at the bottom of it.",
          `Ask for a copy of your data, a correction or deletion by emailing ${site.email}. We reply within 30 days.`,
          "If you are in the EU, the UK or India, you also have the rights given by the GDPR, the UK GDPR or the Digital Personal Data Protection Act, including complaining to your data protection authority.",
        ] }] },
        { h: "Children", p: ["The site is not meant for children under 16, and we do not knowingly collect their data."] },
        { h: "Changes", p: ["If this policy changes, the date at the top changes too. Important changes are announced in the weekly email."] },
      ]}
    />
  );
}
