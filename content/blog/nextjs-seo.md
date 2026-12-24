---
title: "Nextjs SEO: a working setup for Next.js 16, with code"
seoTitle: "Nextjs SEO Guide: Next.js 16 Setup with Real Code"
description: "Nextjs SEO step by step on Next.js 16: metadata, canonical, sitemap, robots, structured data, share images and speed, with code from this site and a checker."
category: build-in-public
hub: vibe-coding
primaryKeyword: nextjs seo
secondaryKeywords: [next.js seo, next js seo, next.js 16 seo, nextjs app router seo, nextjs metadata, next.js generatemetadata, nextjs title template, nextjs canonical url, nextjs sitemap, next.js sitemap.ts, nextjs robots.txt, nextjs structured data, nextjs json-ld, nextjs open graph image, opengraph-image nextjs, nextjs noindex, metadatabase nextjs, nextjs core web vitals, next/image priority deprecated, next/font seo, is nextjs good for seo, nextjs seo checklist, next-seo vs metadata api, faq schema google 2026, nextjs blog seo]
geoKeywords: [Next.js SEO guide in English, Next.js SEO for developers in India, Next.js SEO for agencies in the USA, Next.js SEO for agencies in the UK]
imageAlt: "Nextjs SEO in one page file: title, description, sitemap and schema, with the Next.js logo"
dek: "Good Nextjs SEO needs seven things: server-rendered pages, a unique title and description, a canonical address, an honest sitemap, a careful robots file, structured data and fast loading. Next.js 16 has built-in support for each one, so you can do it without an extra SEO package."
takeaways:
  - "Next.js writes the tags, but you still have to give every page its own title, description and canonical address."
  - "If a page sets openGraph, it replaces the whole openGraph object from the layout. A small helper function solves this."
  - "Google ignores priority and changefreq in a sitemap. It uses lastmod only when the dates are honest."
  - "FAQ rich results left Google Search on May 7, 2026, so don't add FAQ markup to win extra space."
goal: product
emailList: weekly
emailOffer: Get the free AI starter kit
emailOfferText: Six free courses, tools to try, prompts to copy and a plan for your first week.
faq:
  - q: "Is Next.js good for SEO?"
    a: "Yes, it is a strong base, because pages can be built as complete HTML before anybody visits. A search engine doesn't have to run your JavaScript to find the text. The framework can't make thin content useful, though, and it can't write your titles."
  - q: "Do I still need the next-seo package?"
    a: "For a new App Router project, no. The built-in metadata object covers titles, descriptions, canonical links, robots rules and share cards. If an older project uses the package and works, there is no rush to change it."
  - q: "Can I export metadata from a client component?"
    a: "No. The metadata object and generateMetadata work only in Server Components. Keep page.tsx on the server and move the interactive part into its own file with use client at the top."
  - q: "How long does Google take to show my changes?"
    a: "Google has to visit and process the page again first, and nobody can promise a date. Use the URL Inspection tool in Search Console to see the last visit and to ask for a new one on important pages."
  - q: "Do I need a separate sitemap for every language?"
    a: "Not necessarily. Next.js can list the language versions of a page inside one sitemap entry, or as links in the page head through alternates.languages. Choose one way and keep it complete, so every version points to all the others."
  - q: "Does structured data improve my ranking?"
    a: "Google describes it as a way to understand a page and to make it eligible for rich results, which are search results with extra details. It doesn't promise a higher position. Mark up only what visitors can see on the page."
summary: "Put the shared parts in one helper, keep dates honest, and test the finished HTML instead of the code. Then spend the rest of your time on pages that answer a real question."
sources:
  - title: "generateMetadata (Next.js Docs)"
    url: https://nextjs.org/docs/app/api-reference/functions/generate-metadata
  - title: "JSON-LD guide (Next.js Docs)"
    url: https://nextjs.org/docs/app/guides/json-ld
  - title: "Image component (Next.js Docs)"
    url: https://nextjs.org/docs/app/api-reference/components/image
  - title: "Build and submit a sitemap (Google Search Central)"
    url: https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap
  - title: "Block Search indexing with noindex (Google Search Central)"
    url: https://developers.google.com/search/docs/crawling-indexing/block-indexing
  - title: "Latest documentation updates (Google Search Central)"
    url: https://developers.google.com/search/updates
  - title: "Specify a canonical URL (Google Search Central)"
    url: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
  - title: "Core Web Vitals and Google Search (Google Search Central)"
    url: https://developers.google.com/search/docs/appearance/core-web-vitals
published: 2026-12-25
status: published
---

Many Next.js guides show the right code for the wrong year. They use an image setting that is now deprecated, or promise a Google feature that no longer exists.

This one uses the code of the site you are reading, which runs on Next.js 16.5.3 and is [public on GitHub](https://github.com/Omjade/OmJadePortfolio). Every rule was compared with the Next.js documentation and Google's own pages in December 2026.

## What does Nextjs SEO include?

SEO, or search engine optimisation, means helping search engines find, understand and show your pages. In Next.js, a popular framework for building websites with React, most of the technical part lives in a handful of files:

| Job | Where in the App Router | The usual mistake |
| --- | --- | --- |
| Title and description | `metadata` or `generateMetadata` | The same title on many pages |
| Canonical address | `alternates.canonical` | Set once in the layout, so every page points to the homepage |
| Page list | `app/sitemap.ts` | Today's date on every page |
| Crawler rules | `app/robots.ts` | Used to hide pages |
| Structured data | A `script` tag in the page | Describes things nobody can see |
| Share image | `openGraph.images` or `opengraph-image` | Lost when a page sets `openGraph` |
| Speed | `next/image`, `next/font` | Large pictures without a `sizes` value |

The **App Router** is the newer way to organise a Next.js project, with an `app` folder. Everything below uses it.

### Why does rendering come first?

A search engine reads text most reliably when it is already in the HTML. A blog post is the same for every visitor, so build it in advance. On this site, `generateStaticParams` returns every post, and `dynamicParams = false` gives a 404 for any address that isn't on the list.

## How do you set titles and descriptions?

Export a `metadata` object from a page with fixed content. Use `generateMetadata` when the content comes from a file or a database. In Next.js 16, `params` is a promise, so you have to `await` it:

```tsx
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return pageMeta({
    title: post.seoTitle,
    description: post.description,
    path: post.url,
    image: post.image,
  });
}
```

### What is the trap with openGraph?

Next.js joins the metadata of the layout and the page, but only at the top level. If your layout sets `openGraph` with a site name and an image, and a page sets `openGraph` with just a title, the [whole object is replaced](https://nextjs.org/docs/app/api-reference/functions/generate-metadata). The image is gone, and you only notice when somebody shares the page.

The cure is one helper that always returns the full set. This is a shortened version of the one in `src/lib/seo.ts` on this site:

```tsx
import type { Metadata } from "next";

type PageSeo = { title: string; description: string; path: string; image?: string; noindex?: boolean };

export function pageMeta({ title, description, path, image = "/og/default.png", noindex }: PageSeo): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, siteName: "Your site", title, description, images },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    ...(noindex && { robots: { index: false, follow: true } }),
  };
}
```

`title.absolute` ignores any title template from the layout, so what you type is what appears. If you prefer "Page | Brand" everywhere, use a template in the layout and a plain title here.

### How long should a title and description be?

Google has no fixed limit and [cuts titles to fit the screen](https://developers.google.com/search/docs/appearance/title-link). As a working rule, this site keeps titles at 60 characters or less and descriptions between 120 and 160. That is a house rule, not one of Google's. Write each one for a single page, and put the important words first.

## How do you set the canonical URL?

A **canonical** link tells search engines which address is the main one when the same page can be reached in several ways. Set `metadataBase` once in the root layout, then give each page its own path:

```tsx
// app/layout.tsx
export const metadata = { metadataBase: new URL("https://example.com") };

// app/about/page.tsx
export const metadata = { alternates: { canonical: "/about" } };
```

Next.js turns the path into a full address, which is the form [Google recommends](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls). Don't put a canonical in the root layout. Pages without their own would inherit it and tell Google that they are all copies of the homepage.

When an address changes for good, use a permanent redirect. Google treats redirects and canonical links as strong signals, and a sitemap entry as a weak one.

## What should be in the Next.js sitemap?

List the pages you want in search, each with the date of its last real change. Add a file called `app/sitemap.ts`:

```tsx
import type { MetadataRoute } from "next";
import { allPosts } from "@/content/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://example.com";
  const posts = allPosts()
    .filter((post) => post.status === "published")
    .map((post) => ({ url: base + post.url, lastModified: post.updatedAt }));
  return [{ url: base, lastModified: new Date("2026-12-22") }, ...posts];
}
```

Many examples write `lastModified: new Date()`. This claims that every page changed today, again and again. Google says it uses the date [only if it is consistently accurate](https://developers.google.com/search/docs/crawling-indexing/sitemaps/build-sitemap), so a false one makes the whole column worthless. This site keeps a date in the code for fixed pages and takes the date of a post from the post.

Google also ignores `priority` and `changefreq`. You will find `priority` in this site's sitemap. It does no harm, but it does nothing for Google either, so you can leave it out.

## robots.txt or noindex: which one hides a page?

Use `noindex` to keep a page out of search results. Use robots.txt to keep crawlers from wasting time on addresses such as internal search. They sound similar, and mixing them up causes trouble.

A page that is blocked in robots.txt can still appear in Google when other sites link to it. And if you use both, the crawler [never sees the noindex](https://developers.google.com/search/docs/crawling-indexing/block-indexing), because it isn't allowed to open the page.

| You want | Use |
| --- | --- |
| A thank-you page outside search | `robots: { index: false }` in the metadata |
| Fewer visits to endless filter pages | `disallow` in `app/robots.ts` |
| A draft that only you can see | Don't publish it, or put it behind a login |
| A private document | A login. Neither of the two protects anything |

A simple `app/robots.ts` is enough for most sites:

```tsx
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/search" },
    sitemap: "https://example.com/sitemap.xml",
  };
}
```

## How do you add structured data?

**Structured data** is a machine-readable description of the page, usually written as JSON-LD, a small block of JSON in a `script` tag. Next.js recommends a normal `script` tag, not `next/script`, because it is data and not a program. This is the whole component on this site:

```tsx
export default function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
```

The `replace` matters. Without it, text that contains a closing script tag could break out of the block. The [Next.js guide](https://nextjs.org/docs/app/guides/json-ld) shows the same protection.

For a blog post, use `BlogPosting` with the headline, author, image, `datePublished` and `dateModified`. Add `BreadcrumbList` for the path to the page. Then test the address in Google's Rich Results Test.

### Is FAQ markup still worth it?

Not for extra space in Google. The [FAQ rich result stopped appearing](https://developers.google.com/search/updates) on May 7, 2026, and Google removed its documentation in June. This site still includes `FAQPage` data, because it is a valid way to describe questions that are visible on the page. I wouldn't spend an afternoon adding it to an old site.

## How do you make share images?

A share image is the picture that appears when someone posts your link. Make it 1200 by 630 pixels. In Next.js you have three good options:

1. **One image for the whole site.** Put `opengraph-image.png` in the `app` folder. Best for small sites.
2. **Images made by code.** Add an `opengraph-image.tsx` file that draws the title with `ImageResponse`. Best for many pages.
3. **Images made in advance.** A script draws one PNG per post, and the metadata points to it. This site does that, because the pictures use its own fonts and logos.

An image set in the page's metadata wins over the file in the folder. If the wrong picture shows up, look there first.

## How fast does the site need to be?

Google's targets are called **Core Web Vitals**, and there are [three of them](https://developers.google.com/search/docs/appearance/core-web-vitals):

| Measure | Good value | What helps in Next.js |
| --- | --- | --- |
| Largest Contentful Paint (LCP), the main content is visible | Within 2.5 seconds | `next/image` with `sizes`, and `preload` for the top picture |
| Interaction to Next Paint (INP), the page reacts to a tap | Under 200 milliseconds | Fewer client components |
| Cumulative Layout Shift (CLS), things don't jump | Under 0.1 | Width and height on images, `next/font` |

One change breaks many older examples. From Next.js 16, the `priority` setting of the image component is [deprecated](https://nextjs.org/docs/app/api-reference/components/image). Use `preload` for the one large picture at the top, or `loading="eager"` if you only want to turn off lazy loading.

The repo for this site has a small speed script that imitates a slow phone and fails above 2.5 seconds LCP or 0.1 CLS. A lab test like that finds problems early. The numbers in Search Console come from real visitors, so they have the last word.

## How do you check it all?

Test the finished HTML, because that is what a crawler gets. This script needs only Node.js. Save it as `seo-check.mjs`:

```js
// Usage: node seo-check.mjs https://example.com https://example.com/about
const find = (html, pattern) => html.match(pattern)?.[1]?.trim() ?? "";
const plain = (url) => url.replace(/\/$/, "");
const titles = new Map();
let failed = false;

for (const url of process.argv.slice(2)) {
  const response = await fetch(url);
  const html = await response.text();
  const problems = [];
  const title = find(html, /<title[^>]*>([^<]*)<\/title>/);
  const canonical = find(html, /<link rel="canonical" href="([^"]*)"/);

  if (response.status !== 200) problems.push(`status ${response.status}`);
  if (!title) problems.push("no title");
  if (titles.has(title)) problems.push(`same title as ${titles.get(title)}`);
  if (!find(html, /<meta name="description" content="([^"]*)"/)) problems.push("no description");
  if (plain(canonical) !== plain(url)) problems.push(`canonical is "${canonical}"`);
  if (!find(html, /<meta property="og:image" content="([^"]*)"/)) problems.push("no share image");
  if (/<meta name="robots" content="[^"]*noindex/.test(html)) problems.push("noindex");
  if ((html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push("needs exactly one h1");
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch { problems.push("broken JSON-LD"); }
  }

  titles.set(title, url);
  failed ||= problems.length > 0;
  console.log(`${problems.length ? "FIX" : "OK "} ${url}  ${problems.join(", ")}`);
}
process.exitCode = failed ? 1 : 0;
```

It was run on Node.js 24.19 against six addresses of this site in December 2026. Five real pages passed, and a made-up address failed as it should:

```text
OK  https://omjade.com/blog/build/edit-reels-with-claude
FIX https://omjade.com/not-a-page  status 404, no description, canonical is "", no share image, noindex
```

The script expects the tags in the order Next.js writes them, so it isn't meant for other systems.

## What can't Next.js do for you?

It can't choose a topic people search for, answer the question better than the page above you, or earn links. If your pages are thin, a perfect setup only helps Google find thin pages faster.

It is also fine to pick something simpler. For five pages that rarely change, a website builder may be all you need. If you want a fast site without building it yourself, see [AI websites by Jade AI Labs](/labs/ai-websites), or [send a question](/labs/contact) first.

If you build with AI tools, start with these [Claude Code best practices](/blog/build/claude-code-best-practices). The idea behind them is explained in [what an AI agent is](/blog/learn/what-is-an-ai-agent). This site's own layout for [a how-to post](/blog/build/edit-reels-with-claude) is a good page to view as source code while you read this list. And if you get stuck, the [Modern AI Society community](/community) is a friendly place to ask.
