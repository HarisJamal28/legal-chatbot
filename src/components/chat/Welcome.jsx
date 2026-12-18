import Icon, { Crescent } from "../Icons";
import { Split } from "../Motion";
import { EXPERTISE } from "../../data/content";
import { useAuth } from "../../context/AuthContext";

const ICONS = ["gavel", "scale", "doc", "pen"]; // criminal, family, property, business (matches EXPERTISE order)

// Shown for every new (empty) conversation.
export default function Welcome({ onAsk }) {
  const { user } = useAuth();
  const first = user.name.trim().split(/\s+/)[0];
  return (
    <div className="welcome">
      <p className="eyebrow"><Crescent size={16} /> Assalam o Alaikum, {first}</p>
      <h1><Split text="How can I help with your *legal question* today?" /></h1>
      <p className="welcome__lead">
        Ask about the Constitution, criminal procedure, tenancy, family law or company registration,
        in English or Urdu. Every answer points to the law behind it.
      </p>
      <p className="welcome__urdu" lang="ur" dir="rtl">اپنا قانونی سوال یہاں پوچھیں</p>
      <ul className="welcome__cards">
        {EXPERTISE.map((e, n) => (
          <li key={e.title} style={{ "--n": n }}>
            <button className="ask-card" onClick={() => onAsk(e.question)}>
              <Icon name={ICONS[n]} size={22} />
              <span><strong>{e.title}</strong><small>{e.question}</small></span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
