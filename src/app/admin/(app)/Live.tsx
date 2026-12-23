"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Reads the numbers again every 30 seconds while the dashboard is on screen, and when you come back to it.
export default function Live() {
  const router = useRouter();
  const [at, setAt] = useState("");
  useEffect(() => {
    const go = () => {
      if (document.visibilityState !== "visible") return;
      router.refresh();
      setAt(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
    };
    const t = setInterval(go, 30_000);
    document.addEventListener("visibilitychange", go);
    return () => { clearInterval(t); document.removeEventListener("visibilitychange", go); };
  }, [router]);
  return <span className="adm-live">Live{at && `, updated ${at}`}</span>;
}
