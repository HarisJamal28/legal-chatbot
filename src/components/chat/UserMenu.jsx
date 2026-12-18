import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Avatar from "../Avatar";
import Icon from "../Icons";
import { useAuth } from "../../context/AuthContext";

export default function UserMenu() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const down = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const key = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", down);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("mousedown", down); document.removeEventListener("keydown", key); };
  }, [open]);

  const signOut = () => { nav("/", { replace: true }); logout(); };

  return (
    <div className="usermenu" ref={ref}>
      <div className={`usermenu__pop ${open ? "is-open" : ""}`} role="menu" aria-hidden={!open}>
        <Link to="/profile" role="menuitem" tabIndex={open ? 0 : -1}><Icon name="user" size={18} /> Profile</Link>
        <button role="menuitem" tabIndex={open ? 0 : -1} onClick={signOut}><Icon name="logout" size={18} /> Log out</button>
      </div>
      <button className="usermenu__btn" onClick={() => setOpen(!open)} aria-haspopup="menu" aria-expanded={open}>
        <Avatar name={user.name} size={38} />
        <span className="usermenu__who"><strong>{user.name}</strong><small>{user.email}</small></span>
        <Icon name="chevron" size={18} />
      </button>
    </div>
  );
}
