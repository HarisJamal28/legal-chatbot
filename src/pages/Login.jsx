import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell";
import Field from "../components/auth/Field";
import GoogleButton from "../components/auth/GoogleButton";
import Icon from "../components/Icons";
import { useAuth } from "../context/AuthContext";
import useTitle from "../lib/useTitle";

export default function Login() {
  useTitle("Log in | AILegalChatbot");
  const { login } = useAuth();
  const nav = useNavigate();
  const from = useLocation().state?.from || "/app";
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: "" }); setFormError(""); };

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email address.";
    if (!form.password) er.password = "Enter your password.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try { await login(form); nav(from, { replace: true }); }
    catch (err) { setFormError(err.message); setBusy(false); }
  };

  return (
    <AuthShell mode="login">
      <h1>Log in</h1>
      <p className="auth__sub">Welcome back. Enter your details to continue to your conversations.</p>
      <GoogleButton />
      <div className="auth__divider"><span>or with email</span></div>
      <form onSubmit={submit} noValidate>
        {formError && <p className="notice notice--error" role="alert">{formError}</p>}
        <Field label="Email" icon="mail" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set("email")} error={errors.email} />
        <Field label="Password" icon="lock" type="password" autoComplete="current-password" placeholder="Your password" value={form.password} onChange={set("password")} error={errors.password} />
        <button className="btn btn--solid auth__submit" disabled={busy}>
          {busy ? "Logging in…" : <>Log in <Icon name="up" size={16} /></>}
        </button>
      </form>
      <p className="auth__switch">New here? <Link to="/register" className="link">Create an account</Link></p>
    </AuthShell>
  );
}
