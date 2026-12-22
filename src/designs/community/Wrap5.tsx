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
          Same membership either way. Pick how you want to pay; everything inside is included.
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
          Your founding price is locked for life. When the founding seats close, new members pay more.
        </p>
        <span className="ld-t">
          Limited time
        </span>
      </div>
    </div>
  );
}
