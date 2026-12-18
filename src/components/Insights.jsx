import Icon from "./Icons";
import Landmark from "./Landmark";
import { Reveal } from "./Motion";
import { CITIES, POSTS } from "../data/content";

export default function Insights() {
  const cityName = (id) => CITIES.find((c) => c.id === id)?.name;
  return (
    <section id="insights" className="section insights">
      <div className="container">
        <Reveal className="section__head section__head--left">
          <p className="eyebrow">Insights</p>
          <h2>Ideas for <em>navigating</em> the law.</h2>
          <p>Practical guides on legal topics that matter across Pakistan.</p>
        </Reveal>
        <div className="insights__grid">
          {POSTS.map((p, n) => (
            <Reveal as="article" delay={n * 110} key={p.title} className="post">
              <a href="#insights" className="post__thumb"><Landmark city={p.city} label={`Illustration of ${cityName(p.city)}`} /></a>
              <p className="post__meta">{p.tag} &middot; {p.read}</p>
              <h3>{p.title}</h3>
              <a href="#insights" className="link">Read article <Icon name="up" size={14} /></a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
