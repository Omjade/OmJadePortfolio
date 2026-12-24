import "./ad-slot.css";

// The places where a post can show an ad. All are off, and an empty place shows nothing.
// Before switching one on: AdSense approval, a Google-certified consent banner (EEA, UK, Switzerland),
// the ad addresses in the CSP (next.config.ts), and new Cookies text on /privacy.
export const adSlots = { afterIntro: "", middle: "", end: "", side: "" }; // AdSense ad unit numbers

export default function AdSlot({ place }: { place: keyof typeof adSlots }) {
  if (!adSlots[place]) return null;
  return (
    <aside className={`ad-slot ad-${place}`} aria-label="Advertisement">
      <small>Advertisement</small>
      <div data-ad-slot={adSlots[place]} />
    </aside>
  );
}
