"use client";

import { useEffect } from "react";

// Highlights the "On this page" link for the section being read: the last heading above the
// reading line, or the first one at the top of the page. Without JavaScript the list still works.
export default function TocSpy() {
  useEffect(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>(".toc a[href^='#']")];
    const targets = links.map((a) => document.getElementById(decodeURIComponent(a.hash.slice(1))));
    const bar = document.querySelector<HTMLElement>(".toc .prog i");
    const art = document.querySelector<HTMLElement>("article.art");
    let frame = 0;
    const update = () => {
      frame = 0;
      let active = 0;
      targets.forEach((t, i) => {
        if (t && t.getBoundingClientRect().top <= 140) active = i;
      });
      // the bar fills with how much of the article has been read
      if (bar && art) {
        const r = art.getBoundingClientRect();
        const read = (innerHeight * 0.6 - r.top) / r.height;
        bar.style.width = `${Math.round(Math.min(1, Math.max(0.03, read)) * 100)}%`;
      }
      links.forEach((a, i) => a.classList.toggle("on", i === active));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);
  return null;
}
