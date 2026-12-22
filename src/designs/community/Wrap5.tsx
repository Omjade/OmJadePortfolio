import Plans from "./Plans";

export default function Wrap5() {
  return (
    <div className="wrap">
      {" "}
      <div className="sh">
        <span className="k">
          Membership
        </span>
        <h2>
          {"Join as a "}
          <span className="hl">
            founding member.
          </span>
        </h2>
        <p>
          Same membership either way. Most paid AI communities charge $39 to $129 a month
          <sup>
            *
          </sup>
          ; founding members pay $6, for life.
        </p>
      </div>
      {" "}
      <Plans />
      {" "}
      <div className="ladder reveal">
        <span className="mono">
          Founding offer
        </span>
        <p className="ld-p">
          {"Founding members pay "}
          <b>
            $6 a month for life
          </b>
          {". When founding seats close, new members pay "}
          <b>
            $9
          </b>
          .
        </p>
        <span className="ld-t">
          Limited time
        </span>
      </div>
      {" "}
      <p className="src" style={{ marginTop: "14px" }}>
        * Median paid Skool community from Skoolfiles; large paid AI community tiers from AI Funnel Insider, 2026.
      </p>
    </div>
  );
}
