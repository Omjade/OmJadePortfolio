import Sr from "./Sr";

export default function Wrap5() {
  return (
    <div className="wrap">
      <div className="desk-h">
        <div>
          <span className="mono">
            Desk
          </span>
          <h2>
            Startups and funding
          </h2>
          <p>
            Who raised, who launched, who got acquired, and why it matters. Global, with an India view.
          </p>
        </div>
        <div className="desk-r">
          <span className="dl">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24">
              <path fill="#F0652F" d="M0 24V0h24v24H0zM6.951 5.896l4.112 7.708v5.064h1.583v-4.972l4.148-7.799h-1.749l-2.457 4.875c-.372.745-.688 1.434-.688 1.434s-.297-.708-.651-1.434L8.831 5.896h-1.88z" />
            </svg>
          </span>
          <a href="#" className="t-go">
            {"All startup news "}
            <span className="ar" aria-hidden="true">
              →
            </span>
          </a>
        </div>
      </div>
      {" "}
      <Sr />
    </div>
  );
}
