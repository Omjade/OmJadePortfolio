import StWall from "./StWall";
import Reveal from "./Reveal";

export default function Skills() {
  return (
    <section id="skills" className="sec ">
      <div className="sh reveal">
        <span className="lab">
          Stack
        </span>
        <h2>
          {"What I "}
          <em>
            work with.
          </em>
        </h2>
        <p className="intro">
          A full-stack toolkit spanning AI engineering, data, cloud, and software.
        </p>
      </div>
      <StWall />
      <Reveal />
    </section>
  );
}
