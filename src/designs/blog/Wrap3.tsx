import Link from "next/link";
import Pgrid2 from "./Pgrid2";

export default function Wrap3() {
  return (
    <div className="wrap">
      <div className="ag-h">
        <div>
          <span className="c-ag-l" style={{ fontSize: "24px" }}>
            jade ai labs
            <i style={{ color: "#C9F543", fontStyle: "normal" }}>
              .
            </i>
          </span>
          <h2>
            AI for your business.
          </h2>
          {" "}
          <p>
            Playbooks for owners and teams: what to automate first, what it costs, and how it works in clinics, real estate, e-commerce and more.
          </p>
        </div>
        <Link href="/labs" className="btn ag">
          {"Book a free AI audit "}
          <span className="ar" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
      {" "}
      <Pgrid2 />
    </div>
  );
}
