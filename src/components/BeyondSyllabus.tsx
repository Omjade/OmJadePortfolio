"use client";

import { useState } from "react";
import Section from "./Section";

/**
 * Photos live in /public/OmJadeIMAGES/ named 1.jpg ... 10.jpg
 * Missing images gracefully fall back to a styled placeholder.
 */
// Per-image vertical focus (for portrait shots so faces stay in frame).
const objectPos: Record<number, string> = {
  9: "center top",
};

const items = Array.from({ length: 10 }, (_, i) => ({
  src: `/OmJadeIMAGES/${i + 1}.jpg`,
  caption: "",
  position: objectPos[i + 1] ?? "center",
}));

function GalleryCard({ src, caption, position }: { src: string; caption: string; position: string }) {
  const [error, setError] = useState(false);

  return (
    <figure className="relative w-[280px] sm:w-[340px] lg:w-[360px] aspect-[4/3] shrink-0 rounded-xl overflow-hidden border border-border-bright group">
      {!error ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={caption || "Om Jade, beyond the syllabus"}
          loading="lazy"
          onError={() => setError(true)}
          style={{ objectPosition: position }}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center gap-2 bg-bg-tertiary">
          <span className="font-mono text-[9px] text-text-tertiary/50">image unavailable</span>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      {caption && (
        <figcaption className="absolute bottom-3 left-3 right-3 font-mono text-[11px] text-text-primary translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export default function BeyondSyllabus() {
  // duplicate the list for a seamless infinite loop
  const loop = [...items, ...items];

  return (
    <Section
      id="beyond"
      label="Beyond the Syllabus"
      heading="Life outside the codebase."
      intro="Hackathons, talks, workshops, and the community work that keeps the craft fun."
    >
      <div className="marquee-group relative -mr-4 sm:-mr-8 lg:-mr-12 overflow-hidden">
        {/* edge fades */}
        <div className="absolute left-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-r from-bg-primary to-transparent pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-12 z-10 bg-gradient-to-l from-bg-primary to-transparent pointer-events-none" />

        <div className="flex gap-4 w-max animate-marquee">
          {loop.map((item, i) => (
            <GalleryCard key={i} src={item.src} caption={item.caption} position={item.position} />
          ))}
        </div>
      </div>
    </Section>
  );
}
