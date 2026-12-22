import VideoRow from "@/components/VideoRow";
import Wrap from "./Wrap";

export default function Channels() {
  return (
    <section id="channels" style={{ background: "#0E0E0E", color: "#F4F4F1", padding: "112px 0", overflow: "hidden" }}>
      {" "}
      <Wrap />
      <div className="wrap"><VideoRow /></div>
      {" "}
    </section>
  );
}
