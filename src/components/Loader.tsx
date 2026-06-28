"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

// Each line "executes" in sequence. type: command / output / success
type LineType = "code" | "out" | "ok";
interface Line {
  type: LineType;
  parts: { text: string; cls?: string }[];
}

const script: Line[] = [
  {
    type: "code",
    parts: [
      { text: "import ", cls: "text-[#c792ea]" },
      { text: "Portfolio ", cls: "text-[#82aaff]" },
      { text: "from ", cls: "text-[#c792ea]" },
      { text: "'om-jade'", cls: "text-[#c3e88d]" },
    ],
  },
  {
    type: "code",
    parts: [
      { text: "const ", cls: "text-[#c792ea]" },
      { text: "engineer ", cls: "text-[#82aaff]" },
      { text: "= ", cls: "text-text-secondary" },
      { text: "new ", cls: "text-[#c792ea]" },
      { text: "AIEngineer", cls: "text-[#ffcb6b]" },
      { text: "()", cls: "text-text-secondary" },
    ],
  },
  {
    type: "code",
    parts: [
      { text: "await ", cls: "text-[#c792ea]" },
      { text: "engineer.", cls: "text-text-primary" },
      { text: "build", cls: "text-[#82aaff]" },
      { text: "(", cls: "text-text-secondary" },
      { text: "'systems that ship'", cls: "text-[#c3e88d]" },
      { text: ")", cls: "text-text-secondary" },
    ],
  },
  { type: "out", parts: [{ text: "→ loading models ............ done" }] },
  { type: "out", parts: [{ text: "→ compiling components ...... done" }] },
  { type: "out", parts: [{ text: "→ deploying portfolio ....... done" }] },
  { type: "ok", parts: [{ text: "✓ ready — welcome." }] },
];

const TYPE_SPEED = 24; // ms per char for code lines
const OUT_DELAY = 180; // ms between output lines

export default function Loader() {
  const prefersReducedMotion = useReducedMotion();
  const [done, setDone] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [typedChars, setTypedChars] = useState(0); // chars typed across code lines
  const [outShown, setOutShown] = useState(0); // number of output lines shown
  const [progress, setProgress] = useState(0);

  const codeLines = script.filter((l) => l.type === "code");
  const outLines = script.filter((l) => l.type !== "code");
  const totalCodeChars = codeLines.reduce(
    (n, l) => n + l.parts.reduce((m, p) => m + p.text.length, 0),
    0
  );

  useEffect(() => {
    setMounted(true);
    if (typeof window !== "undefined" && sessionStorage.getItem("om-visited")) {
      setDone(true);
      return;
    }

    if (prefersReducedMotion) {
      sessionStorage.setItem("om-visited", "1");
      const t = setTimeout(() => setDone(true), 500);
      return () => clearTimeout(t);
    }

    let raf = 0;
    let typed = 0;
    // Phase 1: type the code lines
    const typeTimer = setInterval(() => {
      typed += 1;
      setTypedChars(typed);
      if (typed >= totalCodeChars) {
        clearInterval(typeTimer);
        // Phase 2: reveal output lines
        let o = 0;
        const outTimer = setInterval(() => {
          o += 1;
          setOutShown(o);
          if (o >= outLines.length) clearInterval(outTimer);
        }, OUT_DELAY);
      }
    }, TYPE_SPEED);

    const progStart = performance.now();
    const totalMs = 2600;
    const tick = (now: number) => {
      const p = Math.min(((now - progStart) / totalMs) * 100, 100);
      setProgress(p);
      if (p < 100) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const finish = setTimeout(() => {
      sessionStorage.setItem("om-visited", "1");
      setDone(true);
    }, totalMs + 250);

    return () => {
      clearInterval(typeTimer);
      cancelAnimationFrame(raf);
      clearTimeout(finish);
    };
  }, [prefersReducedMotion, totalCodeChars, outLines.length]);

  // lock scroll while visible
  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  // Render code lines up to typedChars
  const renderCode = () => {
    let remaining = typedChars;
    return codeLines.map((line, li) => {
      const lineLen = line.parts.reduce((m, p) => m + p.text.length, 0);
      const show = Math.max(0, Math.min(remaining, lineLen));
      const isCurrent = remaining > 0 && remaining < lineLen;
      remaining -= lineLen;
      if (show <= 0) return null;

      let used = 0;
      return (
        <div key={`c${li}`} className="flex">
          <span className="text-text-tertiary/40 select-none w-6 shrink-0">{li + 1}</span>
          <span className="flex-1">
            {line.parts.map((p, pi) => {
              const start = used;
              used += p.text.length;
              const visible = Math.max(0, Math.min(show - start, p.text.length));
              if (visible <= 0) return null;
              return (
                <span key={pi} className={p.cls}>
                  {p.text.slice(0, visible)}
                </span>
              );
            })}
            {isCurrent && <span className="inline-block w-[7px] h-[14px] -mb-0.5 bg-accent animate-caret" />}
          </span>
        </div>
      );
    });
  };

  if (!mounted) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary px-4"
        >
          {/* faint grid */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(var(--text-tertiary) 1px, transparent 1px), linear-gradient(90deg, var(--text-tertiary) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          {/* glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full bg-accent/[0.06] blur-[120px]" />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="relative w-full max-w-lg"
          >
            <div className="rounded-xl border border-border-bright bg-bg-card/95 overflow-hidden shadow-[0_30px_100px_rgba(0,0,0,0.7)]">
              {/* title bar */}
              <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border bg-bg-secondary">
                <span className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <span className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <span className="w-3 h-3 rounded-full bg-[#27c93f]" />
                <span className="ml-2 font-mono text-[11px] text-text-tertiary">
                  om-jade — build.ts
                </span>
                <span className="ml-auto font-mono text-[10px] text-accent/80">running</span>
              </div>

              {/* code body */}
              <div className="p-5 font-mono text-[12px] sm:text-[13px] leading-[1.7] min-h-[220px]">
                {renderCode()}
                <div className="mt-3 space-y-0.5">
                  {outLines.slice(0, outShown).map((line, i) => (
                    <motion.div
                      key={`o${i}`}
                      initial={{ opacity: 0, x: -4 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.2 }}
                      className={line.type === "ok" ? "text-green-400" : "text-text-tertiary"}
                    >
                      {line.parts[0].text}
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* progress */}
              <div className="px-5 pb-5">
                <div className="h-1 w-full bg-bg-secondary rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-accent-dim via-accent to-accent-dim rounded-full transition-[width] duration-100"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="font-mono text-[10px] text-text-tertiary">
                    compiling portfolio…
                  </span>
                  <span className="font-mono text-[10px] text-text-tertiary">
                    {Math.round(progress)}%
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
