// One settings record for the whole site: address, contact, links and prices.
// Every page, form, schema and email reads from here, so a change is made once.

const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Om Jade",
  legalName: "Om Vinayak Jade",
  // Live: https://omjade.com (set NEXT_PUBLIC_SITE_URL in Vercel). Preview and local fall back safely.
  url: fromEnv || (vercelProd ? `https://${vercelProd}` : "http://localhost:3000"),
  productionUrl: "https://omjade.com",
  email: "omjade2854@gmail.com",
  location: { city: "Nashik", country: "IN" },
  oneLine:
    "Om Jade is an Agentic AI Engineer, an AI and tech creator, the founder of Jade AI Labs and the host of Modern AI Society.",
  social: {
    linkedin: "https://www.linkedin.com/in/om-jade/",
    github: "https://github.com/Omjade",
    youtube: "https://www.youtube.com/@OmJade2854",
    instagram: "https://www.instagram.com/omjade_2854",
    x: "https://x.com/omjade2854",
    threads: "https://www.threads.com/@omjade_2854",
    skool: "https://www.skool.com/modern-ai-society-4973",
    gumroad: "https://omjade.gumroad.com/",
    facebook: "https://www.facebook.com/people/Om-Jade/61584897874495/",
  },
  resume: "/resume.pdf",
} as const;

export type Product = { slug: string; name: string; short: string; about: string; kind: string; price: number; currency: "USD"; url: string; cover: string; og?: string; tags: string[] };
const products: Product[] = [
  {
    slug: "claude-video-editing-skills",
    name: "Claude Video Editing Skills Pack",
    short: "10 reel styles, auto captions and silence removal. One-time purchase.",
    about: "Ten video editing styles and a core skill for Claude: auto captions, silence removal, reframing and clips.",
    kind: "Claude skills",
    price: 29,
    currency: "USD",
    url: "https://omjade.gumroad.com/l/claude-video-editing-skills",
    cover: "/images/claude-pack-cover-wide.jpg",
    og: "/og/claude-pack.png",
    tags: ["Auto captions", "Silence removal", "10 styles"],
  },
];

export const offers = {
  community: {
    name: "Modern AI Society",
    wasMonthly: 9,
    monthly: 6,
    yearly: 60,
    currency: "USD",
    trial: false, // set true only while Om offers the 7-day trial on Skool
    checkoutMonthly: process.env.NEXT_PUBLIC_SKOOL_MONTHLY_URL || "https://www.skool.com/modern-ai-society-4973/about",
    checkoutYearly: process.env.NEXT_PUBLIC_SKOOL_YEARLY_URL || "",
  },
  // Newest first: the first product is the one shown on Home, in the store front, in posts and on /links.
  // Add one here (cover in public/images, then npm run images) and its page and every card follow.
  products: products,
} as const;

export const featuredProduct = offers.products[0];

const join = (url: string, plan: string) => (url ? `${url}${url.includes("?") ? "&" : "?"}utm_source=omjade&utm_medium=site&utm_campaign=community&utm_content=${plan}` : "#join");
export const joinMonthly = join(offers.community.checkoutMonthly, "monthly");
export const joinYearly = join(offers.community.checkoutYearly || offers.community.checkoutMonthly, "yearly");

export const sameAs = [
  site.social.linkedin,
  site.social.github,
  site.social.youtube,
  site.social.instagram,
  site.social.x,
  site.social.threads,
  site.social.facebook,
  site.social.skool,
  site.social.gumroad,
];

export const absolute = (path = "/") => new URL(path, site.url).toString();
