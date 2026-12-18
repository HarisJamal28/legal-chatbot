import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { load, save } from "../lib/storage";
import { dayKey } from "../lib/dates";

const StatsContext = createContext(null);
export const useStats = () => useContext(StatsContext);

const empty = () => ({
  firstSeen: Date.now(), lastActive: Date.now(),
  sessions: 0,       // times the user has opened the app (once per login / browser session)
  conversations: 0,  // conversations started (deleting a chat doesn't reduce this)
  messages: 0,       // questions sent
  answers: 0,        // answers received
  seconds: 0,        // time spent in the app with the tab visible
  activity: {},      // { "2026-12-17": { messages, sessions } }
  topics: {},        // { "Family law": 3 }
});

const touchDay = (s, patch) => {
  const k = dayKey();
  const day = { messages: 0, sessions: 0, ...s.activity[k] };
  return { ...s, lastActive: Date.now(), activity: { ...s.activity, [k]: patch(day) } };
};

export function StatsProvider({ user, children }) {
  const key = `alc:stats:${user.id}`;
  const [stats, setStats] = useState(() => ({ ...empty(), ...load(key, {}) }));

  useEffect(() => save(key, stats), [key, stats]);

  // Count one session per login / browser session.
  useEffect(() => {
    const flag = `alc:counted:${user.id}`;
    try {
      if (sessionStorage.getItem(flag)) return;
      sessionStorage.setItem(flag, "1");
    } catch { /* ignore */ }
    setStats((s) => touchDay({ ...s, sessions: s.sessions + 1 }, (d) => ({ ...d, sessions: d.sessions + 1 })));
  }, [user.id]);

  // Time in app: a heartbeat while the tab is visible.
  useEffect(() => {
    const id = setInterval(() => {
      if (document.visibilityState === "visible") setStats((s) => ({ ...s, seconds: s.seconds + 15, lastActive: Date.now() }));
    }, 15000);
    return () => clearInterval(id);
  }, []);

  const recordConversation = useCallback(() => setStats((s) => ({ ...s, conversations: s.conversations + 1 })), []);
  const recordMessage = useCallback(
    () => setStats((s) => touchDay({ ...s, messages: s.messages + 1 }, (d) => ({ ...d, messages: d.messages + 1 }))), []);
  const recordAnswer = useCallback(
    (topic) => setStats((s) => ({ ...s, answers: s.answers + 1, topics: topic ? { ...s.topics, [topic]: (s.topics[topic] || 0) + 1 } : s.topics })), []);

  const value = useMemo(() => ({ stats, recordConversation, recordMessage, recordAnswer }), [stats, recordConversation, recordMessage, recordAnswer]);
  return <StatsContext.Provider value={value}>{children}</StatsContext.Provider>;
}
