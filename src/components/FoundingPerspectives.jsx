import { useEffect, useState } from "react";
import Icon from "./Icons";
import { Reveal } from "./Motion";
import { FOUNDERS, FOUNDERS_NOTE } from "../data/content";

// Founding Perspectives: one national figure at a time, with their portrait beside the quote.
export default function FoundingPerspectives() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = (n) => setI((n + FOUNDERS.length) % FOUNDERS.length);

  useEffect(() => {
    if (paused) return undefined;
    const t = setTimeout(() => setI((n) => (n + 1) % FOUNDERS.length), 7000);
    return () => clearTimeout(t);
  }, [i, paused]);

  const f = FOUNDERS[i];
  return (
    <section className="section founders" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <Reveal className="container founders__wrap">
        <img key={`img-${i}`} className="founders__portrait" src={f.image} alt={`Portrait of ${f.name}`} width="360" height="360" loading="lazy" decoding="async" />
        <div className="founders__body">
          <p className="eyebrow">Founding Perspectives</p>
          <figure key={i} className="founders__slide" aria-live="polite">
            <blockquote>“{f.quote}”</blockquote>
            <figcaption>
              <strong>{f.name}</strong>
              <span>{f.role}</span>
              <em>({FOUNDERS_NOTE})</em>
            </figcaption>
          </figure>
          <div className="founders__nav">
            <button onClick={() => go(i - 1)} aria-label="Previous"><Icon name="arrow" size={20} /></button>
            <ul>{FOUNDERS.map((x, n) => (
              <li key={x.name} className={n === i ? "is-active" : ""}>
                <button onClick={() => setI(n)} aria-label={`Show ${x.name}`} aria-current={n === i} />
              </li>
            ))}</ul>
            <button onClick={() => go(i + 1)} aria-label="Next"><Icon name="arrow" size={20} /></button>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
