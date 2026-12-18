// Real auth against the backend (/signup, /login, /logout). The session (JWT + profile) lives in localStorage.
import { load, save } from "../lib/storage";
import { ApiError, clearAuth, loadAuth, request, saveAuth } from "../lib/api";
import { normalizePlan } from "../data/content";

const SINCE_KEY = "alc:since"; // { email: firstSeenTimestamp } (the API doesn't return a signup date)

function memberSince(email) {
  const map = load(SINCE_KEY, {});
  if (!map[email]) { map[email] = Date.now(); save(SINCE_KEY, map); }
  return map[email];
}

export function getSession() {
  return loadAuth()?.user ?? null;
}

export async function login({ email, password }) {
  const data = await request("/login", { method: "POST", auth: false, body: { email: email.trim(), password } });
  const user = {
    id: data.email,
    name: `${data.firstname} ${data.lastname}`.trim() || data.email,
    email: data.email,
    about: data.about,
    plan: normalizePlan(data.plan),
    createdAt: memberSince(data.email),
  };
  saveAuth({ token: data.accessToken, expiresAt: Date.now() + data.expires_in * 1000, user });
  return user;
}

// Re-reads the profile (and current plan) from the server and updates the saved session.
export async function refreshProfile() {
  const data = await request("/me");
  const auth = loadAuth();
  if (!auth) return null;
  const user = { ...auth.user, name: `${data.firstname} ${data.lastname}`.trim() || auth.user.name, about: data.about, plan: normalizePlan(data.plan) };
  saveAuth({ ...auth, user });
  return user;
}

export async function register({ name, email, password }) {
  const [firstname, ...rest] = name.trim().split(/\s+/);
  const lastname = rest.join(" ");
  if (!lastname) throw new ApiError(422, "Please enter your first and last name.");
  await request("/signup", { method: "POST", auth: false, body: { firstname, lastname, email: email.trim(), password, about: "" } });
  return login({ email, password }); // the API doesn't sign you in on signup
}

// Placeholder: wire up Google Identity Services / your OAuth backend here.
export async function loginWithGoogle() {
  const err = new Error("Google sign-in is coming soon. Please use your email for now.");
  err.code = "GOOGLE_NOT_CONFIGURED";
  throw err;
}

export function logout() {
  request("/logout", { method: "POST" }).catch(() => {}); // token is read before this returns; JWTs are stateless
  clearAuth();
}
