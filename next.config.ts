import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Database drivers load from node_modules at runtime instead of being bundled.
  serverExternalPackages: ["@electric-sql/pglite", "@neondatabase/serverless"],
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [60, 75],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/(admin|studio)(.*)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
    ];
  },
  async redirects() {
    const oldHost = "om-jade-portfolio.vercel.app";
    return [
      // Today's live portfolio address moves permanently to omjade.com (plan section 4).
      { source: "/", has: [{ type: "host", value: oldHost }], destination: "https://omjade.com/portfolio", permanent: true },
      { source: "/:path+", has: [{ type: "host", value: oldHost }], destination: "https://omjade.com/:path+", permanent: true },
    ];
  },
};

export default nextConfig;
