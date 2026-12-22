import Link from "next/link";
import { notFound } from "next/navigation";
import Page from "@/designs/store/Page";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import JsonLd from "@/components/JsonLd";
import { breadcrumbs, graph, pageMeta, personId } from "@/lib/seo";
import { absolute, offers } from "@/lib/site";

export const dynamicParams = false;
export const generateStaticParams = () => offers.products.map((p) => ({ product: p.slug }));

export async function generateMetadata({ params }: { params: Promise<{ product: string }> }) {
  const p = offers.products.find((x) => x.slug === "claude-video-editing-skills");
  const { product } = await params;
  if (product !== p?.slug) return {};
  return pageMeta({
    title: "Claude Video Editing Skills Pack: Edit Reels, $29",
    description: "Edit Reels and short videos with Claude: captions, silence removal and ten ready styles. One-time payment of $29 on Gumroad, with free future updates.",
    path: `/store/${product}`,
    image: "/og/claude-pack.png",
  });
}

export default async function Product({ params }: { params: Promise<{ product: string }> }) {
  const p = offers.products.find((x) => x.slug === "claude-video-editing-skills")!;
  if ((await params).product !== p.slug) notFound();
  return (
    <>
      <JsonLd
        data={graph(
          {
            "@type": "Product",
            name: p.name,
            description: "Ten video editing styles and a core skill for Claude: auto captions, silence removal, reframing and clips.",
            image: absolute(p.cover),
            brand: { "@type": "Brand", name: "Om Jade" },
            manufacturer: { "@id": personId },
            category: "Digital product",
            offers: { "@type": "Offer", price: p.price, priceCurrency: p.currency, url: absolute(`/store/${p.slug}`), availability: "https://schema.org/InStock" },
          },
          breadcrumbs([{ name: "Store", path: "/store" }, { name: p.name, path: `/store/${p.slug}` }]),
        )}
      />
      <SiteHeader current="/store" />
      <main id="main">
        <div className="pg-store"><nav className="wrap st-crumb" aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/store">Store</Link> / {p.name}</nav></div>
        <Page view="product" />
      </main>
      <SiteFooter />
    </>
  );
}
