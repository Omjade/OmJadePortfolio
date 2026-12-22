// The animated agent loop from the post design (24).
export default function AgentLoop() {
  return (
    <figure className="fig">
        <svg viewBox="0 0 640 260" className="loop" role="img" aria-label="The agent loop: goal, plan, use a tool, check, repeat">
          <rect x="20" y="100" width="120" height="60" rx="16" fill="#0E0E0E" />
          <text x="80" y="136" textAnchor="middle" fill="#C8F542" style={{ fontFamily: "var(--f-tight)" }} fontWeight="800" fontSize="18">
            Goal
          </text>
          <path d="M140 130h40" stroke="#0E0E0E" strokeWidth="3" />
          <circle cx="380" cy="130" r="100" fill="none" stroke="#0E0E0E" strokeWidth="3" strokeDasharray="8 8">
            <animateTransform attributeName="transform" type="rotate" from="0 380 130" to="360 380 130" dur="30s" repeatCount="indefinite" />
          </circle>
          <g style={{ fontFamily: "var(--f-tight)" }} fontWeight="800" fontSize="16" textAnchor="middle">
            <rect x="320" y="10" width="120" height="44" rx="22" fill="#C8F542" stroke="#0E0E0E" strokeWidth="3" />
            <text x="380" y="38">
              Plan
            </text>
            <rect x="440" y="108" width="140" height="44" rx="22" fill="#fff" stroke="#0E0E0E" strokeWidth="3" />
            <text x="510" y="136">
              Use a tool
            </text>
            <rect x="320" y="206" width="120" height="44" rx="22" fill="#fff" stroke="#0E0E0E" strokeWidth="3" />
            <text x="380" y="234">
              Check
            </text>
            <rect x="180" y="108" width="110" height="44" rx="22" fill="#fff" stroke="#0E0E0E" strokeWidth="3" />
            <text x="235" y="136">
              Decide
            </text>
          </g>
          <circle r="8" fill="#0E0E0E">
            <animateMotion dur="6s" repeatCount="indefinite" path="M380 30 A100 100 0 1 1 379.9 30" />
          </circle>
        </svg>
        <figcaption>
          The agent loop. It keeps going until the task is done or it hits a limit.
        </figcaption>
      </figure>
  );
}
