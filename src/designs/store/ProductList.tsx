import Link from "next/link";
import Pic from "@/components/Pic";
import { offers } from "@/lib/site";

// Every product in the store. Add one in offers.products (src/lib/site.ts) and it appears here.
export default function ProductList() {
  return (
    <section className="sec soft" id="products">
      <div className="wrap">
        <div className="sh">
          <span className="k">All products</span>
          <h2>Pick a tool. <span className="hl">Use it today.</span></h2>
          <p>Everything here comes from my own workflow. More packs are on the way.</p>
        </div>
        <div className="prod-list">
          {offers.products.map((p) => (
            <Link key={p.slug} href={`/store/${p.slug}`} className="c-prod">
              <Pic src={p.cover} alt={`${p.name} cover`} loading="lazy" sizes="(max-width: 700px) 90vw, 200px" />
              <div className="cp-b">
                <span className="c-tag dk">Claude skills</span>
                <b>{p.name}</b>
                <p>{p.short}</p>
                <span className="cp-p">
                  <b>${p.price}</b>
                  <span className="btn lime">See the pack <span className="ar" aria-hidden="true">→</span></span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
