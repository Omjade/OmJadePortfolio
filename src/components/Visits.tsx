"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

const send = (data: object) => {
  try { navigator.sendBeacon("/api/hit", JSON.stringify(data)); } catch { /* statistics must never break a page */ }
};
const off = () => navigator.webdriver || (navigator as { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
let first = true;

// Anonymous visit count for /admin/analysis: page, referring site and campaign. No cookie, no visitor ID.
export default function Visits() {
  const path = usePathname();
  useEffect(() => {
    if (off() || path.startsWith("/admin")) return;
    let entry = false, ref = "";
    const q = new URLSearchParams(location.search);
    if (first) {
      const nav = performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined;
      try { ref = document.referrer ? new URL(document.referrer).hostname : ""; } catch { /* unusual referrer */ }
      entry = ref !== location.hostname && nav?.type !== "reload" && nav?.type !== "back_forward";
      first = false;
    }
    send({ kind: "view", path, entry, ref: entry ? ref : "", source: q.get("utm_source"), medium: q.get("utm_medium"), campaign: q.get("utm_campaign") });
  }, [path]);
  useEffect(() => {
    if (off()) return;
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || location.pathname.startsWith("/admin")) return;
      const target = a.protocol === "mailto:" ? "Email" : a.protocol.startsWith("http") && a.hostname !== location.hostname ? a.hostname.replace(/^www\./, "") : "";
      if (target) send({ kind: "click", path: location.pathname, target });
    };
    document.addEventListener("click", onClick, { capture: true });
    return () => document.removeEventListener("click", onClick, { capture: true });
  }, []);
  return null;
}
