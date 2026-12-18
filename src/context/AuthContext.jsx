import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import * as api from "../services/authService";
import { UNAUTHORIZED_EVENT, clearAuth } from "../lib/api";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => api.getSession()); // lazy: no flash of the login page on refresh

  const login = useCallback(async (creds) => setUser(await api.login(creds)), []);
  const register = useCallback(async (data) => setUser(await api.register(data)), []);
  const loginWithGoogle = useCallback(() => api.loginWithGoogle(), []);
  const logout = useCallback(() => {
    setUser((u) => {
      if (u) { try { sessionStorage.removeItem(`alc:counted:${u.id}`); } catch { /* ignore */ } }
      return null;
    });
    api.logout();
  }, []);

  // Pick up plan changes made since the last login (e.g. a new subscription).
  useEffect(() => {
    if (!api.getSession()) return;
    api.refreshProfile().then((fresh) => { if (fresh) setUser(fresh); }).catch(() => { /* offline: keep the saved plan */ });
  }, []);

  // The API rejected our token (expired or invalid): drop the session and send the user to /login.
  useEffect(() => {
    const onUnauthorized = () => { clearAuth(); setUser(null); };
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
  }, []);

  const value = useMemo(() => ({ user, login, register, loginWithGoogle, logout }), [user, login, register, loginWithGoogle, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
