import { STATUTES } from "../data/content";

export default function Marquee() {
  const items = [...STATUTES, ...STATUTES];
  return (
    <div className="marquee" aria-label="Laws covered">
      <ul className="marquee__track">
        {items.map((s, n) => (
          <li key={n} aria-hidden={n >= STATUTES.length}>{s}</li>
        ))}
      </ul>
    </div>
  );
}
