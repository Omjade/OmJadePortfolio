import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, Inter } from "next/font/google";
import "./globals.css";

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = "https://omjade.vercel.app";
const title = "Om Jade | Generative AI Engineer";
const description =
  "Om Jade is a Generative AI Engineer building production-grade LLM applications, agentic workflows, RAG systems, and intelligent automation. Skilled in Machine Learning, Data Science & Analytics, and Data Engineering.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Om Jade Portfolio",
  authors: [{ name: "Om Vinayak Jade", url: siteUrl }],
  creator: "Om Vinayak Jade",
  keywords: [
    "Om Jade",
    "Om Vinayak Jade",
    "Generative AI Engineer",
    "AI Engineer",
    "Machine Learning Engineer",
    "Agentic AI",
    "LLM",
    "RAG",
    "LangChain",
    "LangGraph",
    "Data Science",
    "Data Engineering",
    "MLOps",
    "Nashik",
    "Portfolio",
  ],
  alternates: { canonical: siteUrl },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Om Jade — Portfolio",
    title,
    description,
    images: [
      {
        url: "/om-jade.jpg",
        width: 1200,
        height: 1200,
        alt: "Om Jade, Generative AI Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    creator: "@omjade2854",
    images: ["/om-jade.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a0c10",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Om Vinayak Jade",
    alternateName: "Om Jade",
    url: siteUrl,
    image: `${siteUrl}/om-jade.jpg`,
    jobTitle: "Generative AI Engineer",
    description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Nashik",
      addressCountry: "IN",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "K.K. Wagh Institute of Engineering Education and Research, Nashik",
    },
    knowsAbout: [
      "Generative AI",
      "Agentic AI",
      "Machine Learning",
      "Data Science & Analytics",
      "Data Engineering",
      "LLM",
      "RAG",
      "MLOps",
    ],
    sameAs: [
      "https://github.com/Omjade",
      "https://www.linkedin.com/in/om-jade/",
      "https://x.com/omjade2854",
      "https://www.youtube.com/@OmJade2854",
      "https://www.instagram.com/omjade_2854",
    ],
  };

  const themeInit = `(function(){try{var t=localStorage.getItem('om-theme');if(t==='light'){document.documentElement.setAttribute('data-theme','light');}}catch(e){}})();`;

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${ibmPlexMono.variable} ${inter.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body className="min-h-full flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
