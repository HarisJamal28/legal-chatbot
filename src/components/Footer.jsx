import { Crescent } from "./Icons";
import { BRAND, DISCLAIMER } from "../data/content";

const cols = [
  { title: "Explore", links: ["Expertise", "Pricing", "Insights", "Careers"] },
  { title: "Help", links: ["FAQs", "Support", "API docs", "Legal resources"] },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <strong className="footer__brand"><Crescent /> {BRAND}</strong>
          <p>A legal assistant for people and practices across Pakistan.</p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4>{c.title}</h4>
            <ul>{c.links.map((l) => <li key={l}><a href="#home">{l}</a></li>)}</ul>
          </div>
        ))}
        <div>
          <h4>Contact</h4>
          <ul><li>info@ailegalchatbot.pk</li><li>+92 51 000 0000</li><li>Blue Area, Islamabad</li></ul>
        </div>
      </div>
      <div className="container footer__legal">
        <p>© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
        <p>Disclaimer: {DISCLAIMER}</p>
      </div>
    </footer>
  );
}
