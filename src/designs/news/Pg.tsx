import Link from "next/link";
import Mast from "./Mast";
import Top from "./Top";
import Ai from "./Ai";
import Launches from "./Launches";
import BigTech from "./BigTech";
import Startups from "./Startups";
import Tech from "./Tech";
import Compare from "./Compare";
import Policy from "./Policy";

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
            <Link href="/news" aria-current="page" className="on">
              AI News
            </Link>
            <Link href="/blog">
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
      <Mast />
      <Top />
      <Ai />
      <Launches />
      <BigTech />
      <Startups />
      <Tech />
      <Compare />
      <Policy />
      <section className="sec soft">
        <div className="wrap hw">
          {" "}
          <div>
            <span className="k dotk">
              How we write it
            </span>
            <h2>
              {"Checked before "}
              <span className="hl">
                it reaches you.
              </span>
            </h2>
          </div>
          {" "}
          <div className="hw-g">
            <div className="hw-c">
              <span className="b-ic">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
              </span>
              <h3>
                Two sources
              </h3>
              <p>
                Every story is checked against the official post, filing or release notes, plus one more source.
              </p>
            </div>
            <div className="hw-c">
              <span className="b-ic">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="9" cy="8" r="3.5" />
                  <path d="M3 20c0-3.5 2.7-6 6-6s6 2.5 6 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .7 3 2.8 3 6" />
                </svg>
              </span>
              <h3>
                Written for you
              </h3>
              <p>
                Each story says what changes for your work, money, studies or business, not just the headline.
              </p>
            </div>
            <div className="hw-c">
              <span className="b-ic">
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
              </span>
              <h3>
                Dated and corrected
              </h3>
              <p>
                Every story carries its date and time, and corrections are marked at the top.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" id="brief">
        <div className="wrap">
          <div className="cta-band dark2">
            <div>
              <span className="mono" style={{ color: "#C8F542" }}>
                Free, every morning
              </span>
              <h2>
                Get the brief in your inbox.
              </h2>
              {" "}
              <div className="brief-form" style={{ marginTop: "26px", borderColor: "#fff" }}>
                <span>
                  you@email.com
                </span>
                <a href="#" className="btn lime">
                  {"Subscribe free "}
                  <span className="ar" aria-hidden="true">
                    →
                  </span>
                </a>
              </div>
            </div>
            {" "}
            <div className="nl-stack" aria-hidden="true">
              <div className="nl n0">
                <b>
                  The Daily AI Brief
                </b>
                <i className="skl" style={{ width: "90%" }} />
                <i className="skl" style={{ width: "70%" }} />
                <i className="skl" style={{ width: "80%" }} />
              </div>
              <div className="nl n1">
                <b>
                  The Daily AI Brief
                </b>
                <i className="skl" style={{ width: "90%" }} />
                <i className="skl" style={{ width: "70%" }} />
                <i className="skl" style={{ width: "80%" }} />
              </div>
              <div className="nl n2">
                <b>
                  The Daily AI Brief
                </b>
                <i className="skl" style={{ width: "90%" }} />
                <i className="skl" style={{ width: "70%" }} />
                <i className="skl" style={{ width: "80%" }} />
              </div>
            </div>
          </div>
        </div>
      </section>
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
