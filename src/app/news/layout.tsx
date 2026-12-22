import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { live } from "@/lib/sections";
import "@/designs/news/news.css";
import "@/designs/post/post.css";
import "@/designs/post/responsive.css";
import "@/designs/news/responsive.css";

export default function NewsLayout({ children }: { children: React.ReactNode }) {
  const cta = live.dailyBrief ? { label: "Get the free daily brief", href: "/news#brief" } : { label: "Get the weekly email", href: "/news#brief" };
  return (
    <>
      <SiteHeader current="/news" cta={cta} />
      <main id="main" className="pg-news">{children}</main>
      <SiteFooter />
    </>
  );
}
