import Icon from "./Icons";
import { POSTS } from "../data/content";

export default function Blog() {
  return (
    <section id="blog" className="section blog">
      <div className="container">
        <header className="section__head section__head--left">
          <h2>Legal insights and updates</h2>
          <p>Stay current with legal tech, new regulations and practical guides for Pakistan.</p>
        </header>
        <div className="blog__grid">
          {POSTS.map((p) => (
            <article key={p.title} className="post">
              <div className="post__thumb"><Icon name={p.icon} size={72} /></div>
              <span className="tag">{p.date} · {p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.excerpt}</p>
              <a href="#blog" className="link">Read article <Icon name="arrow" size={16} /></a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
