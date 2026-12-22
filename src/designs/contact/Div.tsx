import Link from "next/link";
import Wrap from "./Wrap";

export default function Div() {
  return (
    <div style={{ fontFamily: "var(--f-sans)", color: "#0E0E0E" }}>
      {" "}
      {" "}
      <nav aria-label="Breadcrumb" className="wrap" style={{ fontSize: "13px", color: "#55575C", paddingTop: "8px" }}>
        <Link href="/" style={{ color: "#55575C" }}>
          Home
        </Link>
        {" / Contact"}
      </nav>
      {" "}
      <Wrap />
      {" "}
      {" "}
    </div>
  );
}
