import Icon from "./Icons";
import { FEATURES } from "../data/content";

export default function Features() {
  return (
    <section id="features" className="section features">
      <div className="container features__grid">
        <div className="features__intro">
          <h2>Simplify legal work with faster AI insights</h2>
          <p>
            Skip the hours of searching through statutes and judgments. AILegalChatbot
            finds the relevant provisions and explains them in plain language.
          </p>
          <a href="#pricing" className="btn btn--accent">Try premium</a>
        </div>
        <div className="features__cards">
          {FEATURES.map((f) => (
            <article key={f.title} className="card card--feature">
              <Icon name={f.icon} size={40} />
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
