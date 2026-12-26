import Pic from "@/components/Pic";
import type { Product } from "@/lib/site";

// The page of any product that has no hand-made page of its own. Filled from offers.products (src/lib/site.ts).
export default function ProductPage({ p }: { p: Product }) {
  return (
    <section className="sec soft" id="pack">
      <div className="wrap pk">
        <div className="pk-l"><Pic src={p.cover} alt={`${p.name} cover`} preload sizes="(max-width: 1000px) 92vw, 760px" /></div>
        <div className="pk-r">
          <span className="pc-c"><i style={{ background: "#0E0E0E" }} />{p.kind}</span>
          <h1>{p.name}</h1>
          <p className="pk-d">{p.about}</p>
          <div className="buy">
            <div><b>${p.price}</b><span>one-time · instant download · final sale</span></div>
            <a href={p.url} className="btn dark big" target="_blank" rel="noopener">Buy on Gumroad <span className="ar" aria-hidden="true">→</span></a>
          </div>
          <dl className="dt">{p.tags.map((t) => <div key={t}><dt>Included</dt><dd>{t}</dd></div>)}</dl>
        </div>
      </div>
    </section>
  );
}
