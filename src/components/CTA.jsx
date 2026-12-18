import { Link } from "react-router-dom";
import Icon from "./Icons";
import { useAuth } from "../context/AuthContext";
import Landmark from "./Landmark";
import { Reveal } from "./Motion";

export default function CTA() {
  const { user } = useAuth();
  return (
    <section className="cta">
      <div className="container cta__grid">
        <Reveal>
          <p className="eyebrow">Start a conversation</p>
          <h2>Every important <em>question</em> deserves a considered answer.</h2>
          <Link to={user ? "/app" : "/register"} className="btn btn--solid">Ask your question <Icon name="up" size={16} /></Link>
        </Reveal>
        <Landmark city="peshawar" label="Bala Hisar Fort, Peshawar" />
      </div>
    </section>
  );
}
