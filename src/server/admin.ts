import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { readSession, SESSION_COOKIE } from "@/lib/session";

// Every admin page and action calls this, in addition to proxy.ts.
export async function requireAdmin() {
  const session = await readSession((await cookies()).get(SESSION_COOKIE)?.value);
  if (!session) redirect("/admin/login");
  return session;
}

// Dates in the dashboard follow Indian time, also on Vercel where the server clock is UTC.
const zone = { timeZone: "Asia/Kolkata" } as const;
export const when = (x: Date | string | null) => (x ? new Date(x).toLocaleString("en-GB", { ...zone, day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : "");
export const onDay = (x: Date | string | null) => (x ? new Date(x).toLocaleDateString("en-GB", { ...zone, day: "numeric", month: "short", year: "numeric" }) : "");

export const rowsOf = <T,>(r: unknown): T[] => ((r as { rows?: T[] }).rows ?? (r as T[]));
