import { useEffect } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { StatsProvider } from "../context/StatsContext";
import { ChatProvider } from "../context/ChatContext";

// Signed-in area. Stats + chat state live here so they survive moving between chat and profile.
export function ProtectedLayout() {
  const { user } = useAuth();
  const loc = useLocation();
  if (!user) return <Navigate to="/login" replace state={{ from: loc.pathname }} />;
  return (
    <StatsProvider user={user} key={user.id}>
      <ChatProvider>
        <Outlet />
      </ChatProvider>
    </StatsProvider>
  );
}

// Login / register: signed-in users go straight to the chat.
export function GuestOnly() {
  const { user } = useAuth();
  return user ? <Navigate to="/app" replace /> : <Outlet />;
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => { if (!hash) window.scrollTo(0, 0); }, [pathname, hash]);
  return null;
}
