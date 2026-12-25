import type { Brand } from "@/components/BrandIcon";
import { site } from "@/lib/site";

// Where to follow Om: icon, name, handle, address. Used on Home and About.
export const socials: { brand: Brand; name: string; handle: string; href: string }[] = [
  { brand: "instagram", name: "Instagram", handle: "@omjade_2854", href: site.social.instagram },
  { brand: "youtube", name: "YouTube", handle: "@OmJade2854", href: site.social.youtube },
  { brand: "linkedin", name: "LinkedIn", handle: "/in/om-jade", href: site.social.linkedin },
  { brand: "x", name: "X", handle: "@omjade2854", href: site.social.x },
  { brand: "facebook", name: "Facebook", handle: "Om Jade", href: site.social.facebook },
];

// The three channels a reader is asked to follow. YouTube's own link opens its subscribe box.
export function followLinks(business = false) {
  const order: Brand[] = business ? ["linkedin", "youtube", "instagram"] : ["youtube", "instagram", "linkedin"];
  return order.map((b) => socials.find((s) => s.brand === b)!).map((s) => (s.brand === "youtube" ? { ...s, href: `${s.href}?sub_confirmation=1` } : s));
}
