import Shell from "./Shell";

export default function Main() {
  return (
    <div className="main">
      <header className="top">
        <div className="shell top-in">
          <a href="#hero" className="logo" aria-label="omjade. back to top">
            <span style={{ font: "800 26px/1 var(--f-tight)", letterSpacing: "-.05em" }}>
              omjade
              <i style={{ color: "#C8F542", fontStyle: "normal" }}>
                .
              </i>
            </span>
          </a>
          {" "}
          <nav className="nav" aria-label="Portfolio">
            <a href="#about">
              About
            </a>
            <a href="#projects">
              Work
            </a>
            <a href="#experience">
              Experience
            </a>
            <a href="#education">
              Education
            </a>
            <a href="#skills">
              Skills
            </a>
            <a href="#research">
              Research
            </a>
            <a href="#contact">
              Contact
            </a>
            <a className="res" href="/resume.pdf" target="_blank" rel="noopener">
              Resume
            </a>
          </nav>
        </div>
      </header>
      <main id="main">
        <Shell />
      </main>
    </div>
  );
}
