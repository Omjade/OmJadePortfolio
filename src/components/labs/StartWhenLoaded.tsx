"use client";

import { useEffect } from "react";

// Starts the heavy demo animations once the page has finished loading, so they never slow loading down.
export default function StartWhenLoaded() {
  useEffect(() => {
    const svgs = document.querySelectorAll<SVGSVGElement>(".pg-labs #demo svg");
    svgs.forEach((s) => s.pauseAnimations?.());
    let t = 0;
    const go = () => {
      t = window.setTimeout(() => {
        document.documentElement.classList.add("demo-on");
        svgs.forEach((s) => s.unpauseAnimations?.());
      }, 1200);
    };
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    return () => { window.clearTimeout(t); window.removeEventListener("load", go); };
  }, []);
  return null;
}
