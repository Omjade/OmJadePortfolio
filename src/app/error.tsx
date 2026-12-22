"use client";

import Link from "next/link";
import { useEffect } from "react";
import "./status.css";

// Shown if a page fails while loading. The header and footer stay as plain links.
export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);
  return (
    <main id="main" className="status oj-wrap">
      <Link href="/" className="status-logo" aria-label="Om Jade home">
        omjade<i>.</i>
      </Link>
      <span className="status-mono">Something went wrong</span>
      <h1>
        That didn&apos;t load. <span>Let&apos;s try again.</span>
      </h1>
      <p>It&apos;s on our side, not yours. If it keeps happening, tell me on the contact page.</p>
      <div className="status-links">
        <button type="button" onClick={reset}>
          Try again <span aria-hidden="true">↻</span>
        </button>
        <Link href="/">
          Go to the homepage <span aria-hidden="true">→</span>
        </Link>
      </div>
    </main>
  );
}
