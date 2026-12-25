import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Inter_Tight, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import { site } from "@/lib/site";
import Analytics from "@/components/Analytics";
import Visits from "@/components/Visits";
import Dot from "@/components/dot/Dot";
import "./globals.css";

// Variable fonts: one file per family covers every weight the designs use.
const sans = Instrument_Sans({ variable: "--f-sans", subsets: ["latin"], display: "swap" });
const tight = Inter_Tight({ variable: "--f-tight", subsets: ["latin"], display: "swap" });
const mono = JetBrains_Mono({ variable: "--f-mono", subsets: ["latin"], display: "swap", preload: false });
const serif = Instrument_Serif({ variable: "--f-serif", subsets: ["latin"], weight: "400", style: ["normal", "italic"], display: "swap", preload: false });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: "Om Jade: Agentic AI Engineer, AI Creator and Educator", template: "%s" },
  applicationName: "Om Jade",
  authors: [{ name: site.name, url: site.productionUrl }],
  creator: site.name,
  formatDetection: { telephone: false },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FFFFFF",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${tight.variable} ${mono.variable} ${serif.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        {children}
        <Analytics />
        <Visits />
        <Dot />
      </body>
    </html>
  );
}
