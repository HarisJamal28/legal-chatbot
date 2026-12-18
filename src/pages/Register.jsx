import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthShell from "../components/auth/AuthShell";
import Field from "../components/auth/Field";
import GoogleButton from "../components/auth/GoogleButton";
import Icon from "../components/Icons";
import { useAuth } from "../context/AuthContext";
import useTitle from "../lib/useTitle";

export default function Register() {
  useTitle("Create account | AILegalChatbot");
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" });
  const [errors, setErrors] = useState({});
  const [formError, setFormError] = useState("");
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); setErrors({ ...errors, [k]: "" }); setFormError(""); };

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (form.name.trim().split(/\s+/).filter(Boolean).length < 2) er.name = "Enter your first and last name.";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) er.email = "Enter a valid email address.";
    if (form.password.length < 8) er.password = "Use at least 8 characters.";
    if (form.confirm !== form.password) er.confirm = "Passwords do not match.";
    setErrors(er);
    if (Object.keys(er).length) return;
    setBusy(true);
    try { await register(form); nav("/app", { replace: true }); }
    catch (err) { setFormError(err.message); setBusy(false); }
  };

  return (
    <AuthShell mode="register">
      <h1>Create your account</h1>
      <p className="auth__sub">Free to start. Save your conversations and track how you use the assistant.</p>
      <GoogleButton label="Sign up with Google" />
      <div className="auth__divider"><span>or with email</span></div>
      <form onSubmit={submit} noValidate>
        {formError && <p className="notice notice--error" role="alert">{formError}</p>}
        <Field label="Full name" icon="user" autoComplete="name" placeholder="Ayesha Raza" value={form.name} onChange={set("name")} error={errors.name} />
        <Field label="Email" icon="mail" type="email" autoComplete="email" placeholder="you@example.com" value={form.email} onChange={set("email")} error={errors.email} />
        <Field label="Password" icon="lock" type="password" autoComplete="new-password" placeholder="At least 8 characters" value={form.password} onChange={set("password")} error={errors.password} />
        <Field label="Confirm password" icon="lock" type="password" autoComplete="new-password" placeholder="Repeat your password" value={form.confirm} onChange={set("confirm")} error={errors.confirm} />
        <button className="btn btn--solid auth__submit" disabled={busy}>
          {busy ? "Creating account…" : <>Create account <Icon name="up" size={16} /></>}
        </button>
      </form>
      <p className="auth__switch">Already have an account? <Link to="/login" className="link">Log in</Link></p>
    </AuthShell>
  );
}
