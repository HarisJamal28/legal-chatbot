import { useState } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icons";
import { Reveal } from "./Motion";
import { CURRENCY, PLANS } from "../data/content";

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <section id="pricing" className="section pricing">
      <div className="container">
        <Reveal className="section__head">
          <p className="eyebrow">Pricing</p>
          <h2>Plans designed <em>around you.</em></h2>
          <p>Pick the plan that fits how you work. Switch or cancel any time.</p>
          <div className={`toggle ${yearly ? "is-yearly" : ""}`} role="group" aria-label="Billing period">
            <span className="toggle__pill" />
            <button onClick={() => setYearly(false)} aria-pressed={!yearly}>Monthly</button>
            <button onClick={() => setYearly(true)} aria-pressed={yearly}>Yearly</button>
          </div>
        </Reveal>

        <div className="pricing__grid">
          {PLANS.map((p, n) => {
            const price = yearly ? p.yearly : p.monthly;
            return (
              <Reveal key={p.name} delay={n * 110} className={`plan ${p.featured ? "plan--featured" : ""}`}>
                <h3>{p.name}</h3>
                <p className="plan__price">
                  <strong key={price}>{CURRENCY}{price.toLocaleString()}</strong>
                  <span>/ {yearly ? "year" : "month"}</span>
                </p>
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <Link to="/register" className={`btn ${p.featured ? "btn--light" : "btn--solid"}`}>
                  Select plan <Icon name="up" size={16} />
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
