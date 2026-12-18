import { useState } from "react";
import Icon from "./Icons";
import { Reveal } from "./Motion";
import { EXPERTISE } from "../data/content";

export default function Expertise() {
  const [open, setOpen] = useState(0);

  const ask = (q) => {
    window.dispatchEvent(new CustomEvent("ask", { detail: q }));
    document.getElementById("chat")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="expertise" className="section expertise">
      <div className="container expertise__grid">
        <Reveal className="expertise__intro">
          <p className="eyebrow">What it covers</p>
          <h2>Legal insight for important <em>everyday</em> matters.</h2>
          <p>
            From a rent dispute in Lahore to a company registration in Karachi, get a clear first
            answer grounded in the law that applies to you.
          </p>
        </Reveal>

        <ul className="acc">
          {EXPERTISE.map((e, n) => (
            <Reveal as="li" delay={n * 80} key={e.title} className={`acc__row ${open === n ? "is-open" : ""}`}>
              <button className="acc__head" onClick={() => setOpen(open === n ? -1 : n)} aria-expanded={open === n}>
                <span>
                  <strong>{e.title}</strong>
                  <small>{e.text}</small>
                </span>
                <Icon name="up" size={22} />
              </button>
              <div className="acc__body"><div className="acc__inner">
                <p>{e.detail}</p>
                <button className="link" onClick={() => ask(e.question)}>Ask: “{e.question}” <Icon name="up" size={14} /></button>
              </div></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
