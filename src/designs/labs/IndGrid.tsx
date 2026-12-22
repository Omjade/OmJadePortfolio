import Link from "next/link";
import { getIndustry, industries } from "@/content/labs";

// Twelve industries from the content list, each opening its own page.
const ic = { whatsapp: ["i231e3434", "WhatsApp"], calendar: ["i8f8dc67e", "Google Calendar"], hubspot: ["ie633be09", "HubSpot"], sheets: ["if200f44c", "Google Sheets"], shopify: ["i82a6c585", "Shopify"], stripe: ["i3631a7d0", "Stripe"], instagram: ["i1fae49bd", "Instagram"], notion: ["i02806471", "Notion"], intercom: ["i4c28bb32", "Intercom"], github: ["i6c6e6560", "GitHub"], zoom: ["i72cf9ee4", "Zoom"], airtable: ["i5d692fd1", "Airtable"], calendly: ["i8990c323", "Calendly"] } as const;
type K = keyof typeof ic;
const tiles: [string, string, K[]][] = [
  ["healthcare", "AI receptionist", ["whatsapp", "calendar", "hubspot"]],
  ["real-estate", "Lead replies", ["whatsapp", "hubspot", "sheets"]],
  ["ecommerce", "Order support", ["shopify", "stripe", "whatsapp"]],
  ["saas", "Support agent", ["intercom", "github", "stripe"]],
  ["home-services", "Missed-call text back", ["whatsapp", "calendar", "stripe"]],
  ["restaurants", "Bookings and orders", ["whatsapp", "instagram", "calendar"]],
  ["law-firms", "Client intake", ["calendly", "notion", "zoom"]],
  ["education", "Admissions", ["whatsapp", "zoom", "sheets"]],
  ["salons-and-spas", "DM to booking", ["instagram", "calendar", "stripe"]],
  ["manufacturing", "Quotes and orders", ["sheets", "airtable", "whatsapp"]],
  ["logistics", "Shipment status", ["whatsapp", "sheets", "airtable"]],
  ["marketing-agencies", "Client reports", ["hubspot", "sheets", "notion"]],
];

export default function IndGrid() {
  return (
    <>
      <div className="ind-grid reveal">
        {tiles.map(([slug, job, icons]) => (
          <Link key={slug} href={`/labs/${getIndustry(slug)!.slug}`} className="ind">
            <span className="mono">{job}</span>
            <b>{getIndustry(slug)!.name}</b>
            <div className="stack">
              {icons.map((k) => (
                <span key={k} className="lg" style={{ width: "32px", height: "32px" }}>
                  <svg role="img" aria-label={ic[k][1]} width="16" height="16"><use href={`/sprites/labs.svg#${ic[k][0]}`} /></svg>
                </span>
              ))}
            </div>
          </Link>
        ))}
      </div>
      <Link href="/labs/industries" className="btn b-ink ind-all">See all {industries.length} industries <span className="ar" aria-hidden="true">→</span></Link>
    </>
  );
}
