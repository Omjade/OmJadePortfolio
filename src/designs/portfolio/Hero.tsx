import Pic from "@/components/Pic";


export default function Hero() {
  return (
    <section id="hero" className="hero hx">
      {" "}
      <div className="hx-l">
        {" "}
        <span className="pill rise">
          <span className="dot" />
          Generative AI Engineer
        </span>
        {" "}
        <h1 className="rise d1">
          {"I build AI & Data systems "}
          <em>
            that ship.
          </em>
        </h1>
        {" "}
        <p className="lead rise d2">
          Production-grade Generative AI & LLM applications, agentic workflows, and intelligent automation systems, from rapid prototyping to full deployment.
        </p>
        {" "}
        <p className="found rise d2">
          Strong foundation in
        </p>
        {" "}
        <div className="chips rise d2">
          <span>
            Generative AI
          </span>
          <span>
            Agentic AI
          </span>
          <span>
            Machine Learning
          </span>
          <span>
            Data Science & Analytics
          </span>
          <span>
            Data Engineering
          </span>
        </div>
        {" "}
        <div className="acts rise d3">
          <a className="btn dark" href="/resume.pdf" target="_blank" rel="noopener">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
            </svg>
            {" View Resume"}
          </a>
          {" "}
          <a className="btn" href="https://github.com/Omjade" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" width="16" height="16"><use href="/sprites/portfolio.svg#ib77c6440" /></svg>
            {" GitHub"}
          </a>
          {" "}
          <a className="btn" href="https://www.linkedin.com/in/om-jade/" target="_blank" rel="noopener noreferrer">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="3" />
              <path d="M8 10v7M8 7v.01M12 17v-4a2.5 2.5 0 0 1 5 0v4M12 10v7" />
            </svg>
            {" LinkedIn"}
          </a>
          {" "}
          <a className="btn" href="mailto:omjade2854@gmail.com">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="m3 7 9 6 9-6" />
            </svg>
            {" Email"}
          </a>
        </div>
        {" "}
        <span className="loc rise d4">
          <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          {" Nashik, India"}
        </span>
        {" "}
      </div>
      {" "}
      <div className="hx-r rise d2">
        {" "}
        <div className="arch-bg" aria-hidden="true" />
        {" "}
        <div className="arch">
          <Pic src="/images/om-jade-portrait.jpg" alt="Om Jade, Generative AI Engineer" preload />
        </div>
        {" "}
        <span className="orb o1">
          <svg aria-hidden="true" width="22" height="22"><use href="/sprites/portfolio.svg#i73020f5d" /></svg>
        </span>
        <span className="orb o3">
          <svg aria-hidden="true" width="22" height="22"><use href="/sprites/portfolio.svg#i8bfcd452" /></svg>
        </span>
        <span className="orb o4">
          <svg aria-hidden="true" width="22" height="22"><use href="/sprites/portfolio.svg#i62daa69a" /></svg>
        </span>
        <span className="orb o7">
          <svg aria-hidden="true" width="22" height="22"><use href="/sprites/portfolio.svg#ic237f731" /></svg>
        </span>
        {" "}
        <div className="fc fc-now">
          <span className="fc-ic">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="7" width="18" height="13" rx="2" />
              <path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2" />
            </svg>
          </span>
          <span>
            <small>
              Now
            </small>
            <b>
              AI/ML Engineer @ Aqeeq
            </b>
          </span>
        </div>
        {" "}
        <div className="fc fc-gpa">
          <small>
            CGPA
          </small>
          <b>
            9.36
          </b>
          <span>
            / 10
          </span>
        </div>
        {" "}
      </div>
      {" "}
    </section>
  );
}
