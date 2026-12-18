// Colourful placeholder avatar: initials on a gradient picked from the name.
const PALETTE = [
  ["#FF7A59", "#E8436B"], ["#8B5CF6", "#4F46E5"], ["#F5B53F", "#EE7B30"],
  ["#14B8A6", "#2563EB"], ["#EC4899", "#F97316"], ["#3B82F6", "#06B6D4"],
];

export default function Avatar({ name = "", size = 40, className = "" }) {
  const seed = [...name].reduce((n, ch) => (n * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const [a, b] = PALETTE[seed % PALETTE.length];
  const initials = name.trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join("").toUpperCase() || "?";
  return (
    <span className={`avatar ${className}`} style={{ "--size": `${size}px`, background: `linear-gradient(135deg, ${a}, ${b})` }} aria-hidden="true">
      {initials}
    </span>
  );
}
