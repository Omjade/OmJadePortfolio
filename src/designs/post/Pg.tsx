import Link from "next/link";
import Pw from "./Pw";
import Sec from "./Sec";

export default function Pg() {
  return (
    <div className="pg">
      <header className="hd">
        <div className="wrap hd-in">
          <Link href="/" className="brand" aria-label="Om Jade home">
            <span className="omwm" style={{ font: "800 26px/1 var(--f-tight)", letterSpacing: "-.05em", color: "#0E0E0E" }}>
              omjade
              <i style={{ color: "#C8F542", fontStyle: "normal" }}>
                .
              </i>
            </span>
          </Link>
          {" "}
          <nav aria-label="Main" className="nav">
            <Link href="/news">
              AI News
            </Link>
            <Link href="/blog" aria-current="page" className="on">
              Blog
            </Link>
            <Link href="/free">
              Free
            </Link>
            <Link href="/store">
              Store
            </Link>
            <Link href="/community">
              Community
            </Link>
            <Link href="/labs">
              Jade AI Labs
            </Link>
            <Link href="/about">
              About
            </Link>
            <Link href="/contact">
              Contact
            </Link>
          </nav>
          <a href="#brief" className="btn dark">
            {"Get the free daily brief "}
            <span className="ar" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </header>
      <Pw />
      <Sec />
      <footer className="ft">
        <div className="wrap">
          {" "}
          <div className="ft-top">
            <div className="ft-b">
              <Link href="/" className="brand light" aria-label="Om Jade home">
                <span className="omwm" style={{ font: "800 30px/1 var(--f-tight)", letterSpacing: "-.05em", color: "#F4F4F1" }}>
                  omjade
                  <i style={{ color: "#C8F542", fontStyle: "normal" }}>
                    .
                  </i>
                </span>
              </Link>
              {" "}
              <p>
                Agentic AI Engineer and AI creator. Real AI, built and explained.
              </p>
            </div>
            {" "}
            <div className="fl">
              <span className="k">
                Learn
              </span>
              <Link href="/news">
                AI News
              </Link>
              <Link href="/blog">
                Blog
              </Link>
              <Link href="/free">
                Free library
              </Link>
              <Link href="/free#course">
                AI in 7 days
              </Link>
            </div>
            {" "}
            <div className="fl">
              <span className="k">
                Community
              </span>
              <Link href="/community">
                Modern AI Society
              </Link>
              <Link href="/community#tracks">
                Tracks
              </Link>
              <Link href="/community#how">
                How it works
              </Link>
              <Link href="/community#join">
                Pricing
              </Link>
            </div>
            {" "}
            <div className="fl">
              <span className="k">
                Om Jade
              </span>
              <Link href="/store">
                Store
              </Link>
              <Link href="/about">
                About
              </Link>
              <Link href="/labs">
                Jade AI Labs
              </Link>
              <Link href="/portfolio">
                Portfolio
              </Link>
              <Link href="/contact">
                Contact
              </Link>
            </div>
          </div>
          {" "}
          <div className="ft-word">
            omjade
            <i>
              .
            </i>
          </div>
          {" "}
          <div className="ft-bot">
            <span>
              © 2027 Om Jade. Made for curious people everywhere.
            </span>
            <span>
              <a href="#">
                Privacy
              </a>
              <a href="#">
                Terms
              </a>
              <a href="#">
                Refunds
              </a>
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
