"use client";

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type CSSProperties } from "react";
import Pic from "./Pic";
import { reelCover, reelFilm, reels, type Reel } from "@/content/videos";
import "./reels.css";

const never = () => () => {};
const time = (s: number) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
const Play = ({ size = 18 }: { size?: number }) => <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor" /></svg>;

// The player. Films play here, on our own page; nothing loads until someone presses play.
function Player({ list, at, onClose, onGo }: { list: Reel[]; at: number; onClose: () => void; onGo: (i: number) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const r = list[at];
  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => { document.documentElement.style.overflow = ""; };
  }, []);
  return (
    <dialog ref={ref} className="rp" aria-label={r.title} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()}>
      <div className="rp-in">
        <div className="rp-h"><b>{r.title}</b><button type="button" onClick={() => ref.current?.close()}>Close</button></div>
        <video key={r.id} src={reelFilm(r.id)} poster={reelCover(r.id)} controls autoPlay playsInline preload="metadata" />
        {list.length > 1 && (
          <div className="rp-n">
            <button type="button" onClick={() => onGo((at + list.length - 1) % list.length)}>← Previous</button>
            <button type="button" onClick={() => onGo((at + 1) % list.length)}>Next →</button>
          </div>
        )}
      </div>
    </dialog>
  );
}

// The reel stage: one film plays in the middle, the others wait on both sides.
// Side cards, arrows, a swipe or the arrow keys move it; a press on the middle one opens it with sound.
export default function Reels() {
  const box = useRef<HTMLDivElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [at, setAt] = useState(1);
  const [open, setOpen] = useState<number | null>(null);
  const [seen, setSeen] = useState(false);
  const auto = useSyncExternalStore(never, () => !matchMedia("(prefers-reduced-motion: reduce)").matches, () => false);
  const close = useCallback(() => setOpen(null), []);
  const n = reels.length;
  const go = useCallback((d: number) => setAt((x) => (x + d + n) % n), [n]);

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.35 });
    if (box.current) io.observe(box.current);
    return () => io.disconnect();
  }, []);
  const playing = seen && auto && open === null;
  useEffect(() => {
    const v = film.current;
    if (v && playing) v.play().catch(() => {});
    else v?.pause();
  }, [playing, at]);

  const start = useRef<number | null>(null);
  const swiped = useRef(false);
  return (
    <>
      <div
        ref={box} className="rs" role="group" aria-roledescription="carousel" aria-label="Reels by Om Jade"
        onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); }}
        onPointerDown={(e) => { start.current = e.clientX; swiped.current = false; }}
        onPointerUp={(e) => {
          const dx = start.current === null ? 0 : e.clientX - start.current;
          start.current = null;
          if (Math.abs(dx) > 40) { swiped.current = true; go(dx < 0 ? 1 : -1); }
        }}
        onPointerCancel={() => { start.current = null; }}
        onDragStart={(e) => e.preventDefault()}
      >
        <div className="rs-t">
          {reels.map((r, i) => {
            const o = ((i - at + n + Math.floor(n / 2)) % n) - Math.floor(n / 2); // place, counted from the middle
            const on = o === 0;
            return (
              <button
                key={r.id} type="button" className={`rs-c${on ? " on" : ""}`} style={{ "--o": o, "--a": Math.abs(o), zIndex: 10 - Math.abs(o) } as CSSProperties}
                tabIndex={Math.abs(o) > 1 ? -1 : undefined} aria-label={on ? `Play with sound: ${r.title}` : `Show: ${r.title}`}
                onClick={() => { if (swiped.current) { swiped.current = false; return; } if (on) setOpen(i); else setAt(i); }}
              >
                <Pic src={reelCover(r.id)} alt="" loading="lazy" sizes="(max-width: 700px) 62vw, 330px" />
                {on && seen && auto && <video key={r.id} ref={film} src={reelFilm(r.id)} muted playsInline preload="none" onEnded={() => go(1)} />}
                {on && <span className="rs-p"><Play /> Play with sound</span>}
              </button>
            );
          })}
        </div>
        <div className="rs-n">
          <button type="button" onClick={() => go(-1)} aria-label="Previous reel">←</button>
          <p aria-live="polite"><b>{reels[at].title}</b><small>{at + 1} of {n} · {time(reels[at].seconds)}</small></p>
          <button type="button" onClick={() => go(1)} aria-label="Next reel">→</button>
        </div>
      </div>
      {open !== null && <Player list={reels} at={open} onClose={close} onGo={setOpen} />}
    </>
  );
}

// One reel as a small card, for the side of a post.
export function ReelCard({ id, note = "Watch the short version" }: { id: string; note?: string }) {
  const [on, setOn] = useState(false);
  const r = reels.find((x) => x.id === id) ?? reels[0];
  return (
    <>
      <button type="button" className="r1" onClick={() => setOn(true)}>
        <span className="rl-c"><Pic src={reelCover(r.id)} alt="" loading="lazy" sizes="90px" /><span className="rl-p"><Play size={15} /></span></span>
        <span><small>{note} · {time(r.seconds)}</small><b>{r.title}</b></span>
      </button>
      {on && <Player list={[r]} at={0} onClose={() => setOn(false)} onGo={() => {}} />}
    </>
  );
}

// A silent, looping film inside a phone drawing. Loads only when it comes on screen; a press opens it with sound.
export function PhoneReel({ id }: { id: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  const r = reels.find((x) => x.id === id) ?? reels[0];
  useEffect(() => {
    const v = ref.current;
    if (!v || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) v.play().catch(() => {}); else v.pause(); }, { threshold: 0.4 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <>
      <button type="button" onClick={() => setOn(true)} aria-label={`Play with sound: ${r.title}`} style={{ position: "absolute", inset: 0, padding: 0, border: 0, background: "none", cursor: "pointer" }}>
        <video ref={ref} className="live-clip" src={reelFilm(r.id)} poster={reelCover(r.id)} muted loop playsInline preload="none" />
      </button>
      {on && <Player list={[r]} at={0} onClose={() => setOn(false)} onGo={() => {}} />}
    </>
  );
}
