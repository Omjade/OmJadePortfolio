export default function Log() {
  return (
    <div className="log">
      <div className="log-h">
        <span>
          Execution log
        </span>
        <span style={{ color: "#6FDCAE" }}>
          ● live
        </span>
      </div>
      <div className="ll" style={{ animationDelay: "0.30s" }}>
        <em>
          09:41:02.118
        </em>
        {" "}
        <b>
          trigger
        </b>
        {" whatsapp.message "}
        <em>
          ·
        </em>
        {" received"}
      </div>
      <div className="ll" style={{ animationDelay: "1.05s" }}>
        <em>
          09:41:02.304
        </em>
        {" "}
        <b>
          agent
        </b>
        {" intent=booking "}
        <em>
          ·
        </em>
        {" conf 0.94"}
      </div>
      <div className="ll" style={{ animationDelay: "1.80s" }}>
        <em>
          09:41:02.871
        </em>
        {" "}
        <b>
          tool
        </b>
        {" calendar.free_slots "}
        <em>
          ·
        </em>
        {" 3 found"}
      </div>
      <div className="ll" style={{ animationDelay: "2.55s" }}>
        <em>
          09:41:03.402
        </em>
        {" "}
        <b>
          tool
        </b>
        {" hubspot.upsert "}
        <em>
          ·
        </em>
        {" "}
        <span className="ok">
          ok
        </span>
      </div>
      <div className="ll" style={{ animationDelay: "3.30s" }}>
        <em>
          09:41:03.655
        </em>
        {" "}
        <b>
          tool
        </b>
        {" sheets.append "}
        <em>
          ·
        </em>
        {" "}
        <span className="ok">
          ok
        </span>
      </div>
      <div className="ll" style={{ animationDelay: "4.05s" }}>
        <em>
          09:41:03.950
        </em>
        {" "}
        <b>
          reply
        </b>
        {" sent to customer "}
        <em>
          ·
        </em>
        {" 1.8s"}
      </div>
      <div className="ll" style={{ animationDelay: "4.80s" }}>
        <em>
          09:41:04.120
        </em>
        {" "}
        <b>
          tool
        </b>
        {" notion.summary "}
        <em>
          ·
        </em>
        {" "}
        <span className="ok">
          ok
        </span>
      </div>
      <div className="ll" style={{ animationDelay: "5.55s" }}>
        <em>
          09:41:04.121
        </em>
        {" "}
        <b>
          run
        </b>
        {" status "}
        <em>
          ·
        </em>
        {" "}
        <span className="ok">
          success
        </span>
      </div>
      <div style={{ marginTop: "auto", padding: "16px 18px", display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid #152620" }}>
        <div style={{ display: "flex", justifyContent: "space-between", color: "#8DA098" }}>
          <span>
            run progress
          </span>
          <span style={{ color: "#6FDCAE" }}>
            8 steps
          </span>
        </div>
        <div className="meter">
          <i />
        </div>
      </div>
    </div>
  );
}
