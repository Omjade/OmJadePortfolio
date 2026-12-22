export default function Wrap2() {
  return (
    <div className="wrap">
      <div className="sh">
        <span className="k">
          What Claude does with it
        </span>
        <h2>
          {"Raw clip in. "}
          <span className="lm">
            Ready-to-post out.
          </span>
        </h2>
        <p>
          One prompt like "Edit raw.mp4 in the Cinematic style" runs the whole edit.
        </p>
      </div>
      {" "}
      <div className="term2">
        <div className="t2-top">
          <i />
          <i />
          <i />
          <span>
            claude
          </span>
        </div>
        <div className="t2-b">
          <p>
            <s>
              {">"}
            </s>
            {" Edit raw.mp4 in the Cinematic style"}
          </p>
          <p className="ln" style={{ animationDelay: "0.0s" }}>
            <u>
              ✓
            </u>
            {" Transcribed with word-level timings"}
          </p>
          <p className="ln" style={{ animationDelay: "0.7s" }}>
            <u>
              ✓
            </u>
            {" Removed silences and filler words"}
          </p>
          <p className="ln" style={{ animationDelay: "1.4s" }}>
            <u>
              ✓
            </u>
            {" Captions added, Cinematic style"}
          </p>
          <p className="ln" style={{ animationDelay: "2.1s" }}>
            <u>
              ✓
            </u>
            {" Reframed to 9:16, face tracking"}
          </p>
          <p className="ln" style={{ animationDelay: "2.8s" }}>
            <u>
              ✓
            </u>
            {" Audio cleaned to -16 LUFS"}
          </p>
          <p className="ln" style={{ animationDelay: "3.5s" }}>
            <u>
              ✓
            </u>
            {" Rendered final.mp4"}
          </p>
        </div>
        <span className="t2-note">
          Example run
        </span>
      </div>
      {" "}
      <div className="fts">
        <div className="ft2">
          <span className="b-ic">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3" />
            </svg>
          </span>
          <h3>
            Silence and filler removal
          </h3>
          <p>
            Pauses and um, uh, erm become clean jump cuts.
          </p>
        </div>
        <div className="ft2">
          <span className="b-ic">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 20h4L19 9l-4-4L4 16z" />
              <path d="m13 7 4 4" />
            </svg>
          </span>
          <h3>
            Animated auto captions
          </h3>
          <p>
            1 to 3 words, synced to your voice, designed per style.
          </p>
        </div>
        <div className="ft2">
          <span className="b-ic">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="6" width="13" height="12" rx="2" />
              <path d="m16 10 5-3v10l-5-3" />
            </svg>
          </span>
          <h3>
            Long video to shorts
          </h3>
          <p>
            Finds the strongest 20 to 60 second moments.
          </p>
        </div>
        <div className="ft2">
          <span className="b-ic">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 7l3-3 3 3-3 3M17 4v8M4 20l7-7M9 8l7 7" />
            </svg>
          </span>
          <h3>
            Auto reframe
          </h3>
          <p>
            16:9 to 9:16 with center, blur-fill or face tracking.
          </p>
        </div>
        <div className="ft2">
          <span className="b-ic">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 3 5 14h6l-1 7 8-11h-6z" />
            </svg>
          </span>
          <h3>
            Audio clean-up
          </h3>
          <p>
            Denoise, compression and -16 LUFS for Reels.
          </p>
        </div>
        <div className="ft2">
          <span className="b-ic">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 4h10v4a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M10 14h4v3h-4zM8 20h8" />
            </svg>
          </span>
          <h3>
            Hooks, zooms and SFX
          </h3>
          <p>
            Punch-in zooms, hook titles, CTA cards and sound effects.
          </p>
        </div>
      </div>
    </div>
  );
}
