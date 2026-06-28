"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export interface Segment {
  text: string;
  className?: string;
}

export default function Typewriter({
  segments,
  speed = 85,
  startDelay = 350,
  className,
}: {
  segments: Segment[];
  speed?: number;
  startDelay?: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const full = segments.map((s) => s.text).join("");
  const total = full.length;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (prefersReducedMotion) {
      setCount(total);
      return;
    }
    let i = 0;
    let interval: ReturnType<typeof setInterval>;
    const start = setTimeout(() => {
      interval = setInterval(() => {
        i += 1;
        setCount(i);
        if (i >= total) clearInterval(interval);
      }, speed);
    }, startDelay);

    return () => {
      clearTimeout(start);
      clearInterval(interval);
    };
  }, [total, speed, startDelay, prefersReducedMotion]);

  // Build the visible (typed) portion, preserving per-segment styling.
  const typed: React.ReactNode[] = [];
  let remaining = count;
  segments.forEach((seg, idx) => {
    if (remaining <= 0) return;
    const slice = seg.text.slice(0, remaining);
    typed.push(
      <span key={idx} className={seg.className}>
        {slice}
      </span>
    );
    remaining -= seg.text.length;
  });

  const done = count >= total;

  return (
    <span className={`relative inline-block ${className ?? ""}`}>
      {/* invisible full text reserves layout space (prevents shift) */}
      <span className="invisible" aria-hidden="true">
        {full}
      </span>
      {/* typed overlay */}
      <span className="absolute inset-0" aria-label={full}>
        {typed}
        <span
          className={`inline-block w-[0.5ch] h-[0.9em] translate-y-[0.1em] bg-accent ml-0.5 ${
            done ? "animate-caret" : ""
          }`}
        />
      </span>
    </span>
  );
}
