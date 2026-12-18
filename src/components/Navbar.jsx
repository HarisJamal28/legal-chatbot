import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Icon, { Crescent } from "./Icons";
import Avatar from "./Avatar";
import { useAuth } from "../context/AuthContext";
import { BRAND, NAV_LINKS } from "../data/content";

export default function Navbar() {
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        setScrolled(window.scrollY > 24);
        setProgress(max > 0 ? window.scrollY / max : 0);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <header className={`navbar ${scrolled ? "is-scrolled" : ""}`}>
      <div className="container navbar__bar">
        <a href="#home" className="navbar__brand"><Crescent /> {BRAND}</a>
        <nav className={`navbar__links ${open ? "is-open" : ""}`} aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}><span>{l.label}</span></a>
          ))}
          {user ? (
            <>
              <Link to="/profile" className="navbar__avatar" aria-label="Your profile" onClick={() => setOpen(false)}><Avatar name={user.name} size={36} /></Link>
              <Link to="/app" className="btn btn--soft" onClick={() => setOpen(false)}>Open chat <Icon name="up" size={16} /></Link>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setOpen(false)}><span>Log in</span></Link>
              <Link to="/register" className="btn btn--solid" onClick={() => setOpen(false)}>Get started <Icon name="up" size={16} /></Link>
            </>
          )}
        </nav>
        <button className="navbar__toggle" onClick={() => setOpen(!open)} aria-label="Toggle menu" aria-expanded={open}>
          <Icon name={open ? "close" : "menu"} size={24} />
        </button>
      </div>
      <span className="navbar__progress" style={{ transform: `scaleX(${progress})` }} />
    </header>
  );
}
