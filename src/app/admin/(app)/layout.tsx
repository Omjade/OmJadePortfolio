import type { Metadata } from "next";
import Link from "next/link";
import { requireAdmin } from "@/server/admin";
import Live from "./Live";
import "../admin.css";

export const metadata: Metadata = { title: "omjade admin", robots: { index: false, follow: false } };

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <div className="adm">
      <header className="adm-top">
        <Link href="/admin" className="adm-logo">omjade<i>.</i> admin</Link>
        <nav className="adm-nav" aria-label="Admin">
          <Link href="/admin">Overview</Link>
          <Link href="/admin/analysis">Analysis</Link>
          <Link href="/admin/seo">SEO</Link>
          <Link href="/admin/people">People</Link>
          <Link href="/admin/messages">Messages</Link>
          <Link href="/admin/members">Members</Link>
          <Link href="/admin/deliveries">Deliveries</Link>
          <Link href="/admin/setup">Setup</Link>
          <a href="/admin/export">Export</a>
        </nav>
        <Live />
        <form action="/api/auth/logout" method="post">
          <button className="adm-btn light" style={{ minHeight: 34 }}>Sign out</button>
        </form>
      </header>
      <main className="adm-main" id="main">{children}</main>
    </div>
  );
}
