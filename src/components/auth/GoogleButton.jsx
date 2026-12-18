import { useState } from "react";
import { GoogleIcon } from "../Icons";
import { useAuth } from "../../context/AuthContext";

// Placeholder: shows a "coming soon" note until real Google OAuth is connected
// (implement loginWithGoogle in services/authService.js).
export default function GoogleButton({ label = "Continue with Google" }) {
  const { loginWithGoogle } = useAuth();
  const [note, setNote] = useState("");
  const click = async () => {
    setNote("");
    try { await loginWithGoogle(); }
    catch (e) { setNote(e.message); }
  };
  return (
    <>
      <button type="button" className="btn btn--ghost auth__google" onClick={click}><GoogleIcon /> {label}</button>
      {note && <p className="notice notice--info" role="status">{note}</p>}
    </>
  );
}
