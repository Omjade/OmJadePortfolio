import { live } from "@/lib/sections";
import FhR from "./FhR";

export default function Fh({ tutorials, tools }: { tutorials: boolean; tools: boolean }) {
  return (
    <section className="fh wrap">
      {" "}
      <div className="fh-l reveal">
        <span className="kick">
          <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3" />
          </svg>
          Free AI library
        </span>
        {" "}
        <h1>
          {"Learn AI "}
          <span className="hl">
            for free.
          </span>
          <br />
          Then build it with us.
        </h1>
        {" "}
        <p className="lead">
          Courses, plain-English guides, step-by-step tutorials and the tools worth your time. No paywall. Written by people who build with AI every day.
        </p>
        {" "}
        <div className="cats-row">
          {live.course && (
<a href="#course" className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 9l10-5 10 5-10 5z" />
              <path d="M6 11v5c3 2 9 2 12 0v-5" />
            </svg>
            Free course
          </a>
)}
          <a href="#roadmaps" className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 15c-2-2-3-5-2-9 4-2 8-1 10 1-1 4-4 7-8 8z" />
              <path d="M9 13l-4 1 2-4M11 15l-1 4 4-2" />
            </svg>
            Roadmaps
          </a>
          <a href="#guides" className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3" />
            </svg>
            Guides
          </a>
          {tutorials && (
<a href="#tutorials" className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 7l3-3 3 3-3 3M17 4v8M4 20l7-7M9 8l7 7" />
            </svg>
            Tutorials
          </a>
)}
          {tools && (
<a href="#tools" className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 9h16l-1-4H5zM5 9v10h14V9M10 19v-5h4v5" />
            </svg>
            AI tools
          </a>
)}
          {live.dailyBrief && (
<a href="#brief" className="chip">
            <svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2" />
              <path d="M7 9h7M7 13h7M7 16h4" />
            </svg>
            Daily brief
          </a>
)}
        </div>
      </div>
      {" "}
      <FhR />
    </section>
  );
}
