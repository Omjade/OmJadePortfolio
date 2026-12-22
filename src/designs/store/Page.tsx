import "./store.css";
import "./responsive.css";
import Pg from "./Pg";

export default function Page({ view }: { view: "home" | "product" }) {
  return (
    <div className="pg-store">
      {" "}
      <Pg view={view} />
      {" "}
    </div>
  );
}
