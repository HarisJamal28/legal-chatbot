import { Link } from "react-router-dom";
import Icon, { Crescent } from "../Icons";
import Landmark from "../Landmark";
import { Split } from "../Motion";
import { BRAND } from "../../data/content";

const COPY = {
  login: { eyebrow: "Welcome back", title: "Pick up where your *last question* left off.", city: "lahore", label: "Badshahi Mosque, Lahore" },
  register: { eyebrow: "Create your account", title: "Your first clear answer is *one question* away.", city: "karachi", label: "Mazar-e-Quaid, Karachi" },
};
const POINTS = ["Answers point to the section behind them", "Ask in English or Urdu", "Your conversations stay private"];

export default function AuthShell({ mode, children }) {
  const c = COPY[mode];
  return (
    <div className="auth">
      <aside className="auth__aside">
        <Link to="/" className="auth__brand"><Crescent /> {BRAND}</Link>
        <div className="auth__pitch">
          <p className="eyebrow"><Crescent size={16} /> {c.eyebrow}</p>
          <h2 key={mode}><Split text={c.title} /></h2>
          <ul className="auth__points">
            {POINTS.map((p) => <li key={p}><Icon name="check" size={18} /> {p}</li>)}
          </ul>
        </div>
        <Landmark city={c.city} label={c.label} className="auth__art" />
      </aside>

      <main className="auth__main">
        <Link to="/" className="auth__back"><Icon name="back" size={18} /> Home</Link>
        <div className="auth__card">
          <Link to="/" className="auth__brand auth__brand--mobile"><Crescent /> {BRAND}</Link>
          {children}
        </div>
      </main>
    </div>
  );
}
