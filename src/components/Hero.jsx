import { useRef, useState } from "react";
import Icon, { Crescent } from "./Icons";
import Landmark from "./Landmark";
import { Split } from "./Motion";
import { CITIES } from "../data/content";

export default function Hero() {
  const [i, setI] = useState(0);
  const ref = useRef(null);
  const city = CITIES[i];

  // Subtle parallax: the illustration drifts opposite to the cursor
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    ref.current.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    ref.current.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };

  return (
    <section id="home" className="hero" ref={ref} onMouseMove={onMove}>
      <div className="container hero__grid">
        <div className="hero__copy">
          <p className="eyebrow"><Crescent size={16} /> AI legal assistant for Pakistan</p>
          <h1><Split text="Clarity in *law*. Confidence in *every case*." /></h1>
          <p className="hero__lead">
            Ask about the Constitution, criminal procedure, tenancy, family law or company
            registration and get clear answers in English or Urdu.
          </p>
          <div className="hero__actions">
            <a href="#chat" className="btn btn--solid">Ask a question <Icon name="up" size={16} /></a>
            <a href="#expertise" className="btn btn--ghost">See what it covers</a>
          </div>
          <p className="hero__urdu" lang="ur" dir="rtl">ہر شہری کے لیے انصاف تک آسان رسائی</p>
        </div>

        <figure className="hero__art">
          <Landmark key={city.id} city={city.id} label={`${city.landmark}, ${city.name}`} />
          <figcaption key={`c-${city.id}`}>
            <strong>{city.landmark}</strong>, {city.name}
          </figcaption>
        </figure>
      </div>

      <div className="container">
        <ul className="cities" aria-label="Choose a city">
          {CITIES.map((c, n) => (
            <li key={c.id}>
              <button
                className={n === i ? "is-active" : ""}
                onClick={() => setI(n)}
                onAnimationEnd={(e) => n === i && e.animationName === "progress" && setI((i + 1) % CITIES.length)}
                aria-pressed={n === i}
              >
                <span className="cities__name">{c.name}</span>
                <span className="cities__note">{c.note}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
