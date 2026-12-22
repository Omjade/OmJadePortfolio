import Lps from "./Lps";

export default function Reveal() {
  return (
    <div className="reveal" style={{ position: "relative" }}>
      {" "}
      <input className="tin" type="radio" name="lib" id="a1" defaultChecked />
      <input className="tin" type="radio" name="lib" id="a2" />
      <input className="tin" type="radio" name="lib" id="a3" />
      <input className="tin" type="radio" name="lib" id="a4" />
      <input className="tin" type="radio" name="lib" id="a5" />
      {" "}
      <div className="lib-tabs">
        <label htmlFor="a1">
          Sales
        </label>
        <label htmlFor="a2">
          Customer support
        </label>
        <label htmlFor="a3">
          Operations
        </label>
        <label htmlFor="a4">
          Finance
        </label>
        <label htmlFor="a5">
          Marketing
        </label>
      </div>
      {" "}
      <Lps />
      {" "}
    </div>
  );
}
