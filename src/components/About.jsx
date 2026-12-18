import { Scales } from "./Landmark";
import { Reveal } from "./Motion";
import { PRINCIPLES } from "../data/content";

export default function About() {
  return (
    <section className="section about">
      <div className="container about__grid">
        <Reveal className="about__art"><Scales /></Reveal>
        <div>
          <Reveal>
            <p className="eyebrow">About</p>
            <h2>Legal expertise grounded in <em>Pakistani</em> law.</h2>
            <p className="about__lead">
              We believe good legal help goes beyond quoting the law. It means knowing which court,
              which province and which statute applies to your situation.
            </p>
          </Reveal>
          <ul className="principles">
            {PRINCIPLES.map((p, n) => (
              <Reveal as="li" delay={n * 90} key={p.title}>
                <h3>{p.title}</h3>
                <p>{p.text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
