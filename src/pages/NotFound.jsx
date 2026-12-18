import { Link } from "react-router-dom";
import Robot from "../components/Robot";
import Icon from "../components/Icons";
import { useAuth } from "../context/AuthContext";
import useTitle from "../lib/useTitle";

export default function NotFound() {
  useTitle("Page not found | AILegalChatbot");
  const { user } = useAuth();
  return (
    <main className="notfound">
      <Robot head className="notfound__robot" />
      <p className="notfound__code" aria-hidden="true">404</p>
      <p className="eyebrow">Page not found</p>
      <h1>We couldn't find <em>that page.</em></h1>
      <p className="notfound__text">The link may be broken, or the page may have moved. Let's get you back on track.</p>
      <div className="notfound__actions">
        <Link to="/" className="btn btn--solid">Back to home <Icon name="arrow" size={16} /></Link>
        {user
          ? <Link to="/app" className="btn btn--ghost">Open the chat</Link>
          : <Link to="/login" className="btn btn--ghost">Log in</Link>}
      </div>
    </main>
  );
}
