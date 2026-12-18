// Simple SVG mascot. Replace with your own image: <img src="/robot.png" /> if you prefer.
export default function Robot({ className = "", head = false }) {
  return (
    <svg className={className} viewBox={head ? "30 30 260 220" : "0 0 320 380"} role="img" aria-label="Friendly legal assistant robot">
      <defs>
        <linearGradient id="rb" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="var(--c-glow)" />
          <stop offset="1" stopColor="var(--c-navy-light)" />
        </linearGradient>
      </defs>
      <rect x="90" y="250" width="140" height="120" rx="40" fill="url(#rb)" />
      <rect x="60" y="262" width="46" height="90" rx="23" fill="var(--c-navy-light)" />
      <rect x="214" y="262" width="46" height="90" rx="23" fill="var(--c-navy-light)" />
      <rect x="140" y="226" width="40" height="36" rx="8" fill="var(--c-navy)" />
      <rect x="40" y="40" width="240" height="196" rx="84" fill="url(#rb)" />
      <rect x="66" y="74" width="188" height="120" rx="56" fill="var(--c-navy)" />
      <circle className="robot__eye" cx="120" cy="134" r="22" fill="none" stroke="var(--c-glow)" strokeWidth="7" />
      <circle className="robot__eye" cx="200" cy="134" r="22" fill="none" stroke="var(--c-glow)" strokeWidth="7" />
      <g stroke="var(--c-navy)" strokeWidth="5" fill="none" strokeLinecap="round" transform="translate(160 318)">
        <path d="M0 -24v36M-22 12h44M-18 -14h36M-26 -14l-8 18h16zM26 -14l-8 18h16z" strokeWidth="3.5" />
      </g>
    </svg>
  );
}
