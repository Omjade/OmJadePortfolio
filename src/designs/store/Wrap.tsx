import Rls from "./Rls";

export default function Wrap() {
  return (
    <div className="wrap">
      <div className="sh">
        <span className="k">
          The 10 styles
        </span>
        <h2>
          {"Ten looks. "}
          <span className="hl">
            None of them a template.
          </span>
        </h2>
        <p>
          Each style has its own captions, colours, fonts, motion and playbooks, so your videos look designed, not copied.
        </p>
      </div>
      {" "}
      <Rls />
    </div>
  );
}
