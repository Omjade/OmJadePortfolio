export default function Call({ title, lines }: { title: string; lines: string[] }) {
  return (
    <div className="call">
      {" "}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="mono" style={{ display: "inline-flex", gap: "8px", alignItems: "center", color: "#C7D1CB" }}>
          <span className="blink" />
          {title}
        </span>
      </div>
      {" "}
      <div className="wave" aria-hidden="true">
        <i style={{ animationDelay: "-0.00s" }} />
        <i style={{ animationDelay: "-0.09s" }} />
        <i style={{ animationDelay: "-0.18s" }} />
        <i style={{ animationDelay: "-0.27s" }} />
        <i style={{ animationDelay: "-0.36s" }} />
        <i style={{ animationDelay: "-0.45s" }} />
        <i style={{ animationDelay: "-0.54s" }} />
        <i style={{ animationDelay: "-0.63s" }} />
        <i style={{ animationDelay: "-0.72s" }} />
        <i style={{ animationDelay: "-0.81s" }} />
        <i style={{ animationDelay: "-0.90s" }} />
        <i style={{ animationDelay: "-0.99s" }} />
        <i style={{ animationDelay: "-1.08s" }} />
        <i style={{ animationDelay: "-0.07s" }} />
        <i style={{ animationDelay: "-0.16s" }} />
        <i style={{ animationDelay: "-0.25s" }} />
        <i style={{ animationDelay: "-0.34s" }} />
        <i style={{ animationDelay: "-0.43s" }} />
        <i style={{ animationDelay: "-0.52s" }} />
        <i style={{ animationDelay: "-0.61s" }} />
        <i style={{ animationDelay: "-0.70s" }} />
        <i style={{ animationDelay: "-0.79s" }} />
        <i style={{ animationDelay: "-0.88s" }} />
        <i style={{ animationDelay: "-0.97s" }} />
        <i style={{ animationDelay: "-1.06s" }} />
        <i style={{ animationDelay: "-0.05s" }} />
        <i style={{ animationDelay: "-0.14s" }} />
        <i style={{ animationDelay: "-0.23s" }} />
        <i style={{ animationDelay: "-0.32s" }} />
        <i style={{ animationDelay: "-0.41s" }} />
        <i style={{ animationDelay: "-0.50s" }} />
        <i style={{ animationDelay: "-0.59s" }} />
        <i style={{ animationDelay: "-0.68s" }} />
        <i style={{ animationDelay: "-0.77s" }} />
        <i style={{ animationDelay: "-0.86s" }} />
        <i style={{ animationDelay: "-0.95s" }} />
        <i style={{ animationDelay: "-1.04s" }} />
        <i style={{ animationDelay: "-0.03s" }} />
        <i style={{ animationDelay: "-0.12s" }} />
        <i style={{ animationDelay: "-0.21s" }} />
      </div>
      {" "}
      {lines.map((l, i) => (
        <span key={l} className={`line ${i % 2 ? "a" : "c"}`}>&quot;{l}&quot;</span>
      ))}
      {" "}
    </div>
  );
}
