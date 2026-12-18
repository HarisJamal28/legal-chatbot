// Small fetch wrapper for the backend. Handles the base URL, the Bearer token and error messages.
import { load, save } from "./storage";

export const API_URL = (import.meta.env?.VITE_API_URL || "http://localhost:8000").replace(/\/+$/, "");
export const UNAUTHORIZED_EVENT = "alc:unauthorized";

const AUTH_KEY = "alc:auth"; // { token, expiresAt, user }

export class ApiError extends Error {
  constructor(status, message, partial = "") {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.partial = partial; // text received before a stream was cut off
    this.code = undefined;    // rate-limit reason from the backend, e.g. "ask-day"
    this.resetAt = null;      // when the user may try again (ms since epoch), if the server said
  }
}

export const loadAuth = () => {
  const a = load(AUTH_KEY, null);
  return a?.token && a.expiresAt > Date.now() ? a : null;
};
export const saveAuth = (auth) => save(AUTH_KEY, auth);
export const clearAuth = () => { try { localStorage.removeItem(AUTH_KEY); } catch { /* ignore */ } };

async function toError(res) {
  let body = {};
  try { body = await res.json(); } catch { /* not JSON */ }
  const detail = typeof body.detail === "string" && body.detail ? body.detail : `Request failed (${res.status}).`;
  const err = new ApiError(res.status, detail);
  err.code = body.code;
  let resetAt = Date.parse(body.reset_at);
  const retryAfter = Number(res.headers.get("Retry-After"));
  if (!Number.isFinite(resetAt) && retryAfter > 0) resetAt = Date.now() + retryAfter * 1000;
  err.resetAt = Number.isFinite(resetAt) ? resetAt : null;
  return err;
}

// Returns the raw Response (so streaming callers can read the body themselves).
async function call(path, { method = "GET", body, auth = true, signal } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) {
    const token = loadAuth()?.token;
    if (!token) {
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
      throw new ApiError(401, "Your session has expired. Please log in again.");
    }
    headers.Authorization = `Bearer ${token}`;
  }

  let res;
  try {
    res = await fetch(`${API_URL}${path}`, { method, headers, signal, body: body === undefined ? undefined : JSON.stringify(body) });
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw new ApiError(0, `Can't reach the server at ${API_URL}. Make sure the backend is running.`);
  }
  if (!res.ok) {
    if (res.status === 401 && auth) window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
    throw await toError(res);
  }
  return res;
}

export async function request(path, options) {
  return (await call(path, options)).json();
}

// POST that returns a streamed text/plain body. Calls onHeaders(res.headers) once, then onText(fullTextSoFar).
export async function postStream(path, body, { signal, onHeaders, onText } = {}) {
  const res = await call(path, { method: "POST", body, signal });
  onHeaders?.(res.headers);
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      text += decoder.decode(value, { stream: true });
      onText?.(text);
    }
    text += decoder.decode();
    onText?.(text);
  } catch (err) {
    if (err.name === "AbortError") throw err;
    throw new ApiError(0, "The response was interrupted.", text);
  }
  return text;
}
