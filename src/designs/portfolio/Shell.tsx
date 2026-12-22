import Pic from "@/components/Pic";
import Hero from "./Hero";
import Mq from "./Mq";
import Projects from "./Projects";
import Experience from "./Experience";
import Skills from "./Skills";
import Writing from "./Writing";
import Footer from "./Footer";

export default function Shell() {
  return (
    <div className="shell">
      <Hero />
      <Mq />
      <section id="about" className="sec ">
        <div className="sh reveal">
          <span className="lab">
            About
          </span>
          <h2>
            {"From mechanical systems to "}
            <em>
              intelligent ones.
            </em>
          </h2>
        </div>
        <div className="ab reveal">
          {" "}
          <div className="ab-pics">
            <figure className="p1">
              <Pic src="/images/om-jade-beyond-6.jpg" alt="Om Jade at an event" loading="lazy" />
            </figure>
            {" "}
            <figure className="p2">
              <Pic src="/images/om-jade-beyond-2.jpg" alt="Om Jade at an event" loading="lazy" />
            </figure>
            {" "}
            <div className="ab-path">
              <span>
                <b>
                  01
                </b>
                Diploma, Mechanical
              </span>
              <i />
              <span>
                <b>
                  02
                </b>
                B.Tech, AI & DS
              </span>
              <i />
              <span className="on">
                <b>
                  03
                </b>
                AI/ML Engineer
              </span>
            </div>
          </div>
          {" "}
          <div className="ab-txt">
            {" "}
            <p>
              I'm Om Jade, a B.Tech graduate in Artificial Intelligence and Data Science from K.K. Wagh Institute of Engineering Education and Research, Nashik, graduated June 2026 with a CGPA of 9.36 out of 10.
            </p>
            {" "}
            <p>
              I started in Mechanical Engineering, completing a Diploma with First Class Distinction, before discovering that the engineering problems I found most interesting weren't mechanical at all; they were intelligent. That pivot led me into AI and data science, and I haven't looked back.
            </p>
            {" "}
            <p>
              I'm currently interning as an AI/ML Software Engineer at Aqeeq Technologies, where I build production-grade Generative AI systems: LLM pipelines, agentic workflows, FastAPI microservices, and AI-powered backend integrations used by real businesses and thousands of active users daily.
            </p>
            {" "}
            <div className="facts">
              <div>
                <span>
                  Focus
                </span>
                <b>
                  Generative & Agentic AI
                </b>
              </div>
              <div>
                <span>
                  Now
                </span>
                <b>
                  AI/ML Engineer @ Aqeeq
                </b>
              </div>
              <div>
                <span>
                  Based
                </span>
                <b>
                  Nashik, India
                </b>
              </div>
              <div>
                <span>
                  Grad
                </span>
                <b>
                  B.Tech AI & DS, 2026
                </b>
              </div>
            </div>
          </div>
        </div>
      </section>
      <Projects />
      <Experience />
      <section id="education" className="sec ">
        <div className="sh reveal">
          <span className="lab">
            Education
          </span>
          <h2>
            {"Where I've "}
            <em>
              studied.
            </em>
          </h2>
        </div>
        <div className="edu2 reveal">
          <div className="ed2 big">
            <span className="ed-ic">
              <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M2 9l10-5 10 5-10 5z" />
                <path d="M6 11v5c3 2 9 2 12 0v-5" />
              </svg>
            </span>
            <span className="d">
              Aug 2023 - Jun 2026
            </span>
            <h3>
              B.Tech, Artificial Intelligence & Data Science
            </h3>
            <p>
              K.K. Wagh Institute of Engineering Education and Research, Nashik
            </p>
            <p className="b">
              Affiliated to Savitribai Phule Pune University (SPPU)
            </p>
            <span className="res">
              CGPA 9.36 / 10
            </span>
          </div>
          <div className="ed2">
            <span className="ed-ic">
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z" />
              </svg>
            </span>
            <span className="d">
              Jul 2020 - Jul 2023
            </span>
            <h3>
              Diploma, Mechanical Engineering
            </h3>
            <p>
              Guru Gobind Singh Polytechnic, Nashik
            </p>
            <p className="b">
              MSBTE Board
            </p>
            <span className="res">
              89.49%
            </span>
          </div>
        </div>
      </section>
      <Skills />
      <section id="beyond" className="sec ">
        <div className="sh reveal">
          <span className="lab">
            Beyond the Syllabus
          </span>
          <h2>
            {"Life outside "}
            <em>
              the codebase.
            </em>
          </h2>
          <p className="intro">
            Hackathons, talks, workshops, and the community work that keeps the craft fun.
          </p>
        </div>
        <div className="bento reveal">
          <figure className="g1">
            <Pic src="/images/om-jade-beyond-1.jpg" alt="Om Jade, beyond the syllabus" loading="lazy" />
          </figure>
          <figure className="g3">
            <Pic src="/images/om-jade-beyond-3.jpg" alt="Om Jade, beyond the syllabus" loading="lazy" />
          </figure>
          <figure className="g4">
            <Pic src="/images/om-jade-beyond-4.jpg" alt="Om Jade, beyond the syllabus" loading="lazy" />
          </figure>
          <figure className="g5">
            <Pic src="/images/om-jade-beyond-5.jpg" alt="Om Jade, beyond the syllabus" loading="lazy" />
          </figure>
          <figure className="g7">
            <Pic src="/images/om-jade-beyond-7.jpg" alt="Om Jade, beyond the syllabus" loading="lazy" />
          </figure>
          <figure className="g8">
            <Pic src="/images/om-jade-beyond-8.jpg" alt="Om Jade, beyond the syllabus" loading="lazy" />
          </figure>
          <figure className="g9">
            <Pic src="/images/om-jade-beyond-9.jpg" alt="Om Jade, beyond the syllabus" style={{ objectPosition: "center top" }} loading="lazy" />
          </figure>
          <figure className="g10">
            <Pic src="/images/om-jade-beyond-10.jpg" alt="Om Jade, beyond the syllabus" loading="lazy" />
          </figure>
        </div>
      </section>
      <section id="research" className="sec ">
        <div className="sh reveal">
          <span className="lab">
            Research & Community
          </span>
          <h2>
            {"Published work and "}
            <em>
              affiliations.
            </em>
          </h2>
        </div>
        <div className="res-grid reveal">
          <div>
            <div className="paper">
              <div>
                <div className="meta">
                  <span className="role">
                    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                      <path d="M14 3v5h5" />
                    </svg>
                    {" Lead Author"}
                  </span>
                  <span className="yr">
                    2025
                  </span>
                </div>
                <h3>
                  SmartBiz AI: No-Code Conversational AI for Data and Business Intelligence with Automated Analytics
                </h3>
              </div>
              <a className="lk" href="https://drive.google.com/file/d/1fk62nlppeIQSatAc_g_KoQcOLLUsLGb8/view?usp=sharing" target="_blank" rel="noopener noreferrer">
                {"View Paper "}
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            </div>
            <div className="paper">
              <div>
                <div className="meta">
                  <span className="role">
                    <svg aria-hidden="true" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
                      <path d="M14 3v5h5" />
                    </svg>
                    {" Lead Author"}
                  </span>
                  <span className="yr">
                    2023
                  </span>
                </div>
                <h3>
                  Automatic Hand Brake System
                </h3>
                <p className="venue">
                  2nd International Conference on Recent Trends in Engineering Science, Technology and Management (IC-RTETM-23)
                </p>
              </div>
              <a className="lk" href="https://ijsred.com/special-issues/ic-rtetm-23/IC-RTETM-58.pdf" target="_blank" rel="noopener noreferrer">
                {"View Paper "}
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7M8 7h9v9" />
                </svg>
              </a>
            </div>
          </div>
          <div className="mem">
            <span className="k">
              Memberships
            </span>
            <p>
              Indian Society for Technical Education (ISTE), Student Member
            </p>
            <p>
              Elite Club India, Student Member
            </p>
          </div>
        </div>
      </section>
      <Writing />
      <section id="contact" className="contact cx reveal">
        <div>
          <span className="lab">
            Contact
          </span>
          <h2>
            {"Let's "}
            <em className="lm">
              talk.
            </em>
          </h2>
          {" "}
          <p className="intro">
            Open to full-time roles in Generative AI Engineering, Agentic AI, Machine Learning, and Data Science. Based in Nashik, India, remote ready.
          </p>
          {" "}
          <div className="cl">
            <a href="mailto:omjade2854@gmail.com">
              <span className="ic">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
              <span>
                <small>
                  Email
                </small>
                <b>
                  omjade2854@gmail.com
                </b>
              </span>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
            {" "}
            <a href="https://www.linkedin.com/in/om-jade/" target="_blank" rel="noopener noreferrer">
              <span className="ic">
                <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="3" width="18" height="18" rx="3" />
                  <path d="M8 10v7M8 7v.01M12 17v-4a2.5 2.5 0 0 1 5 0v4M12 10v7" />
                </svg>
              </span>
              <span>
                <small>
                  LinkedIn
                </small>
                <b>
                  linkedin.com/in/om-jade
                </b>
              </span>
              <svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </a>
          </div>
        </div>
        {" "}
        <div className="badge" aria-hidden="true">
          <svg className="ring" viewBox="0 0 200 200">
            <path id="ring-cp" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" fill="none" />
            <text textLength="486"><textPath href="#ring-cp" textLength="486">OPEN TO WORK · GENERATIVE AI · AGENTIC AI · DATA · </textPath></text>
          </svg>
          <svg className="mark" width="112" height="112" viewBox="0 0 32 32" role="img" aria-label="omjade">
            <text x="16" y="22.5" textAnchor="middle" fontWeight="800" fontSize="21" letterSpacing="-1" fill="#0E0E0E" style={{ fontFamily: "var(--f-tight)" }}>
              oj
            </text>
          </svg>
        </div>
      </section>
      <Footer />
    </div>
  );
}
