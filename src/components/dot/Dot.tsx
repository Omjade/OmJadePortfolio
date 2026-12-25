"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { sceneFor } from "@/content/dot";
import DotArt from "./DotArt";
import "./dot.css";

const spots = [64, 38, 54, 70, 46]; // how far down the screen Dot peeks each time, in percent
const PEEK = 5500, HIDE = 3000, FIRST = 2000;
let arrived = false; // the visit's first page: its loading time counts towards the wait, so slow phones don't wait longer

// Hide and seek at the right edge. Dot peeks only as far as the empty page margin is wide, so it never covers content.
// It comes out with its line and button when someone taps or points at it, and goes back on scroll, Escape or a click elsewhere.
// First peek two seconds after the page opens, then three seconds between peeks. Five peeks a page, then it rests. The cross sends it away for the rest of the visit.
export default function Dot() {
  const path = usePathname();
  const [closed, setClosed] = useState(false);
  const [turn, setTurn] = useState(0); // which spot
  const [peek, setPeek] = useState(false);
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLElement>(null);
  const openRef = useRef(false);
  const s = sceneFor(path);

  useEffect(() => { openRef.current = open; }, [open]);
  useEffect(() => {
    if (closed) return;
    let footer = false, n = 0, out = false, timer: ReturnType<typeof setTimeout> | undefined;
    const allowed = () => !footer && !document.hidden;
    const go = () => {
      if (openRef.current) { timer = setTimeout(go, 1500); return; }
      if (out) { out = false; n++; setPeek(false); timer = setTimeout(go, HIDE); return; }
      if (n >= spots.length) return;
      if (allowed()) { setTurn(n); setPeek(true); out = true; timer = setTimeout(go, PEEK); } else timer = setTimeout(go, 300);
    };
    timer = setTimeout(go, arrived ? FIRST : Math.max(400, FIRST + 200 - performance.now()));
    arrived = true;
    const seen = new IntersectionObserver(([e]) => { footer = e.isIntersecting; if (footer) { setOpen(false); setPeek(false); } });
    const foot = document.querySelector("footer.oj-footer, footer.lk-ft");
    if (foot) seen.observe(foot);
    return () => { clearTimeout(timer); seen.disconnect(); setPeek(false); setOpen(false); };
  }, [closed, path]);

  useEffect(() => {
    if (!open) return;
    const y = window.scrollY;
    const back = () => { setOpen(false); };
    const scroll = () => { if (Math.abs(window.scrollY - y) > 120) back(); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") back(); };
    const away = (e: PointerEvent) => { if (!box.current?.contains(e.target as Node)) back(); };
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("keydown", key);
    window.addEventListener("pointerdown", away);
    return () => { window.removeEventListener("scroll", scroll); window.removeEventListener("keydown", key); window.removeEventListener("pointerdown", away); };
  }, [open]);

  if (closed || !s) return null;
  const label = <>{s.label} <span aria-hidden="true">→</span></>;
  return (
    <aside ref={box} className={`ojd${peek ? " peek" : ""}${open ? " open" : ""}${s.labs ? " labs" : ""}`} style={{ top: `${spots[(turn + (s.high ? 1 : 0)) % spots.length]}%` }} aria-label="A tip from Dot" inert={!peek && !open}>
      <div className="ojd-say" id="ojd-say" inert={!open}>
        <p>{s.line}</p>
        {s.href.startsWith("http") ? <a href={s.href} target="_blank" rel="noopener">{label}</a> : <Link href={s.href} prefetch={false}>{label}</Link>}
        <button type="button" onClick={() => { setOpen(false); setClosed(true); }} aria-label="Send Dot away">×</button>
      </div>
      <button type="button" className="ojd-face" onClick={() => setOpen(true)} onPointerEnter={(e) => { if (e.pointerType === "mouse") setOpen(true); }} aria-expanded={open} aria-controls="ojd-say" aria-label="Dot has a tip for you">
        <DotArt look={s.look} />
      </button>
    </aside>
  );
}
