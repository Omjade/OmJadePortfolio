import type { NextConfig } from "next";

// What pages may load. Scripts: our own, plus Plausible and Cloudflare Turnstile when their keys are set.
const dev = process.env.NODE_ENV !== "production";
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""} https://plausible.io https://challenges.cloudflare.com`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  `connect-src 'self' https://plausible.io https://challenges.cloudflare.com${dev ? " ws:" : ""}`,
  "frame-src https://challenges.cloudflare.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  ...(process.env.VERCEL ? ["upgrade-insecure-requests"] : []),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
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
    qualities: [60, 75, 80],
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      { source: "/(admin|studio)(.*)", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }, { key: "Cache-Control", value: "private, no-store" }] },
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
