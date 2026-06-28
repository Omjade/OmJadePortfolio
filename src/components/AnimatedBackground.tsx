"use client";

import { useReducedMotion } from "framer-motion";

export default function AnimatedBackground() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-bg-primary">
      {/* Bright liquid blobs */}
      {!prefersReducedMotion && (
        <div className="absolute inset-0" style={{ filter: "blur(64px)" }}>
          <div
            className="absolute w-[42vw] h-[42vw] top-[-8%] left-[-6%] opacity-[0.20]"
            style={{
              background: "radial-gradient(circle at 30% 30%, #f0954f, #c25a1f 70%)",
              borderRadius: "42% 58% 70% 30% / 45% 45% 55% 55%",
              animation: "blob-morph 16s ease-in-out infinite, blob-drift-a 28s ease-in-out infinite",
            }}
          />
          <div
            className="absolute w-[38vw] h-[38vw] top-[30%] right-[-8%] opacity-[0.16]"
            style={{
              background: "radial-gradient(circle at 40% 40%, #3fa9d9, #1d6fa5 70%)",
              borderRadius: "70% 30% 46% 54% / 30% 60% 40% 70%",
              animation: "blob-morph 20s ease-in-out infinite, blob-drift-b 32s ease-in-out infinite",
            }}
          />
          <div
            className="absolute w-[34vw] h-[34vw] bottom-[-10%] left-[25%] opacity-[0.15]"
            style={{
              background: "radial-gradient(circle at 50% 50%, #a06ad9, #6b3fa0 70%)",
              borderRadius: "34% 66% 56% 44% / 64% 44% 56% 36%",
              animation: "blob-morph 18s ease-in-out infinite, blob-drift-c 26s ease-in-out infinite",
            }}
          />
          <div
            className="absolute w-[30vw] h-[30vw] top-[10%] left-[45%] opacity-[0.13]"
            style={{
              background: "radial-gradient(circle at 50% 50%, #4fd9a9, #1f9c74 70%)",
              borderRadius: "60% 40% 30% 70% / 50% 60% 40% 50%",
              animation: "blob-morph 22s ease-in-out infinite, blob-drift-a 30s ease-in-out infinite",
              animationDelay: "-6s",
            }}
          />
        </div>
      )}

      {/* Static fallback / base tint for reduced motion */}
      {prefersReducedMotion && (
        <>
          <div className="absolute w-[40vw] h-[40vw] top-0 left-0 opacity-[0.12] blur-[80px] rounded-full bg-accent/40" />
          <div className="absolute w-[36vw] h-[36vw] bottom-0 right-0 opacity-[0.10] blur-[80px] rounded-full bg-blue-500/40" />
        </>
      )}

      {/* Water-like turbulence overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.05] mix-blend-overlay">
        <filter id="water">
          <feTurbulence type="fractalNoise" baseFrequency="0.012 0.018" numOctaves="2" seed="7">
            {!prefersReducedMotion && (
              <animate
                attributeName="baseFrequency"
                dur="24s"
                values="0.012 0.018; 0.018 0.012; 0.012 0.018"
                repeatCount="indefinite"
              />
            )}
          </feTurbulence>
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#water)" />
      </svg>

      {/* Fine grid for structure */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage:
            "linear-gradient(var(--text-tertiary) 1px, transparent 1px), linear-gradient(90deg, var(--text-tertiary) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* Vignette to keep edges grounded */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, var(--vignette) 100%)",
        }}
      />
    </div>
  );
}
