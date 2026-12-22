import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Search and AI answer bots are welcome on public pages (plan section 6).
// Private and thin pages stay out. Preview builds are kept out of search entirely.
export default function robots(): MetadataRoute.Robots {
  const isLive = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;
  if (!isLive) return { rules: { userAgent: "*", disallow: "/" } };
  const privatePaths = ["/admin", "/api/", "/studio", "/search", "/thanks"];
  return {
    rules: [
      { userAgent: ["Googlebot", "Bingbot", "OAI-SearchBot", "Claude-SearchBot", "PerplexityBot", "Applebot"], allow: "/", disallow: privatePaths },
      { userAgent: "*", allow: "/", disallow: privatePaths },
    ],
    sitemap: `${site.productionUrl}/sitemap.xml`,
    host: site.productionUrl,
  };
}
