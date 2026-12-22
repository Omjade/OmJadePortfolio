import "./store.css";
import "./responsive.css";
import Pg from "./Pg";
import type { Product } from "@/lib/site";

export default function Page({ product }: { product?: Product }) {
  return (
    <div className="pg-store">
      {" "}
      <Pg product={product} />
      {" "}
    </div>
  );
}
