import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { NOTICE_TEXT, askStream, fetchConversations, makeTitle, removeConversation } from "../services/chatService";
import { guessTopic } from "../services/demoService";
import { useStats } from "./StatsContext";
import { useAuth } from "./AuthContext";
import { load, save } from "../lib/storage";
import { LIMIT_KINDS, limitMessage } from "../lib/limits";
import { normalizePlan } from "../data/content";

const ChatContext = createContext(null);
export const useChat = () => useContext(ChatContext);

const makeId = () => crypto.randomUUID?.() ?? Math.random().toString(36).slice(2) + Date.now().toString(36);
// A conversation that hasn't reached the server yet. The server creates it on the first question
// and tells us its real id, at which point we swap it in.
const isLocal = (id) => id.startsWith("new-");
const blank = () => ({ id: `new-${makeId()}`, title: "New conversation", createdAt: Date.now(), updatedAt: Date.now(), messages: [] });
const byRecent = (a, b) => b.updatedAt - a.updatedAt;

export function ChatProvider({ children }) {
  const { recordConversation, recordMessage, recordAnswer } = useStats();
  const { user } = useAuth();
  const limitKey = `alc:limit:${user?.id}`;

  const [state, setState] = useState(() => { const c = blank(); return { conversations: [c], activeId: c.id }; });
  const [pending, setPending] = useState({});      // convId -> waiting for the first part of the reply
  const [streaming, setStreaming] = useState(null); // { convId, msgId } while a reply is arriving
  const [loadError, setLoadError] = useState("");
  // { kind: "daily" | "minute" | "global", resetAt } while the user is not allowed to ask; remembered across reloads
  const [limit, setLimit] = useState(() => { const l = load(limitKey, null); return l && l.resetAt > Date.now() ? l : null; });
  const [upgradeOpen, setUpgradeOpen] = useState(false);

  const stateRef = useRef(state); stateRef.current = state;
  const pendingRef = useRef({}); pendingRef.current = pending;
  const streamingRef = useRef(null); streamingRef.current = streaming;
  const aborts = useRef({}); // convId -> AbortController of the request in flight
  const limitRef = useRef(limit); limitRef.current = limit;
  const isFree = normalizePlan(user?.plan) === "free";
  const isFreeRef = useRef(isFree); isFreeRef.current = isFree;

  useEffect(() => { save(limitKey, limit); }, [limit, limitKey]);
  // Unblock automatically at the reset time.
  useEffect(() => {
    if (!limit) return undefined;
    const ms = limit.resetAt - Date.now();
    if (ms <= 0) { setLimit(null); return undefined; }
    const t = setTimeout(() => setLimit(null), Math.min(ms + 500, 2 ** 31 - 1));
    return () => clearTimeout(t);
  }, [limit]);

  const markPending = (id, on) => {
    const next = { ...pendingRef.current };
    if (on) next[id] = true; else delete next[id];
    pendingRef.current = next;
    setPending(next);
  };

  const updateConv = (id, fn) =>
    setState((s) => ({ ...s, conversations: s.conversations.map((c) => (c.id === id ? fn(c) : c)) }));

  // Load saved conversations from the API. Local unsaved chats and chats with a request in flight are kept.
  const refresh = useCallback(async () => {
    try {
      const saved = await fetchConversations();
      setLoadError("");
      setState((s) => {
        const keep = s.conversations.filter((c) => isLocal(c.id) || pendingRef.current[c.id] || streamingRef.current?.convId === c.id);
        const keepIds = new Set(keep.map((c) => c.id));
        const conversations = [...keep, ...saved.filter((c) => !keepIds.has(c.id))];
        return { ...s, conversations: conversations.length ? conversations : [blank()], activeId: conversations.some((c) => c.id === s.activeId) ? s.activeId : (conversations[0] ?? blank()).id };
      });
    } catch (err) {
      setLoadError(err.message);
    }
  }, []);

  useEffect(() => { refresh(); }, [refresh]);

  const newChat = useCallback(() => {
    setState((s) => {
      const empty = s.conversations.find((c) => c.messages.length === 0);
      if (empty) { // reuse the empty conversation instead of piling up blanks
        return { conversations: s.conversations.map((c) => (c.id === empty.id ? { ...c, updatedAt: Date.now() } : c)), activeId: empty.id };
      }
      const c = blank();
      return { conversations: [c, ...s.conversations], activeId: c.id };
    });
  }, []);

  const selectChat = useCallback((id) => {
    if (id === stateRef.current.activeId) return;
    setState((s) => ({ ...s, activeId: id }));
  }, []);

  const deleteChat = useCallback(async (id) => {
    aborts.current[id]?.abort();
    setStreaming((st) => (st?.convId === id ? null : st));
    setState((s) => {
      const rest = s.conversations.filter((c) => c.id !== id);
      if (!rest.length) { const c = blank(); return { conversations: [c], activeId: c.id }; }
      return { conversations: rest, activeId: s.activeId === id ? [...rest].sort(byRecent)[0].id : s.activeId };
    });
    if (isLocal(id)) return;
    try { await removeConversation(id); }
    catch (err) { if (err.status !== 404) refresh(); } // couldn't delete on the server: bring it back
  }, [refresh]);

  // A new conversation got its real id from the server.
  const adoptId = (from, to) => {
    setState((s) => ({
      conversations: s.conversations.map((c) => (c.id === from ? { ...c, id: to } : c)),
      activeId: s.activeId === from ? to : s.activeId,
    }));
    if (pendingRef.current[from]) {
      const next = { ...pendingRef.current }; delete next[from]; next[to] = true;
      pendingRef.current = next; setPending(next);
    }
    if (aborts.current[from]) { aborts.current[to] = aborts.current[from]; delete aborts.current[from]; }
    setStreaming((st) => (st?.convId === from ? { ...st, convId: to } : st));
  };

  const send = useCallback(async (raw) => {
    const content = (raw || "").trim();
    const { activeId, conversations } = stateRef.current;
    const conv = conversations.find((c) => c.id === activeId);
    if (!content || !conv) return;
    const blocked = limitRef.current;
    if (blocked && blocked.resetAt > Date.now()) { // not allowed to ask right now
      if (blocked.kind === "daily" && isFreeRef.current) setUpgradeOpen(true);
      return;
    }
    if (pendingRef.current[activeId] || streamingRef.current?.convId === activeId) return;

    let cid = activeId;
    const isFirst = conv.messages.length === 0;
    const botId = makeId();
    const userMsg = { id: makeId(), role: "user", text: content, createdAt: Date.now() };
    updateConv(cid, (c) => ({ ...c, title: isFirst ? makeTitle(content) : c.title, updatedAt: Date.now(), messages: [...c.messages, userMsg] }));
    recordMessage();
    if (isFirst) recordConversation();

    // Create the bot bubble on first call, then keep replacing its text as more arrives.
    // extra: { kind: "error" } for failures, { notice } for "answered without law search"
    const showBot = (text, extra = {}) => updateConv(cid, (c) => {
      const exists = c.messages.some((m) => m.id === botId);
      const messages = exists
        ? c.messages.map((m) => (m.id === botId ? { ...m, text, ...extra } : m))
        : [...c.messages, { id: botId, role: "bot", text, createdAt: Date.now(), ...extra }];
      return { ...c, updatedAt: Date.now(), messages };
    });

    const ctrl = new AbortController();
    aborts.current[cid] = ctrl;
    markPending(cid, true);
    let received = "";
    let notice = null;
    try {
      await askStream({
        question: content,
        chatId: isLocal(cid) ? undefined : cid,
        signal: ctrl.signal,
        onNotice: (code) => { notice = NOTICE_TEXT[code] ?? null; },
        onChatId: (serverId) => { if (serverId && serverId !== cid) { adoptId(cid, serverId); cid = serverId; } },
        onText: (text) => {
          if (!received) { markPending(cid, false); setStreaming({ convId: cid, msgId: botId }); }
          received = text;
          showBot(text, notice ? { notice } : {});
        },
      });
    } catch (err) {
      const kind = LIMIT_KINDS[err.code];
      if (err.status === 429 && kind && err.resetAt) {
        // Out of questions: block the composer until the reset time and (for the daily limit) offer an upgrade.
        const next = { kind, resetAt: err.resetAt };
        setLimit(next);
        showBot(limitMessage(next), { kind: "error" });
        if (kind === "daily" && isFreeRef.current) setUpgradeOpen(true); // paying users see the reset time, not a sales pitch
      } else if (err.name !== "AbortError") { // an abort is the user pressing Stop: keep what arrived
        const partial = err.partial || received;
        if (partial) showBot(`${partial}\n\n(The response was interrupted.)`);
        else showBot(err.message || "Something went wrong. Please try again.", { kind: "error" });
      }
    } finally {
      markPending(cid, false);
      setStreaming((st) => (st?.msgId === botId ? null : st));
      delete aborts.current[cid];
      if (received) recordAnswer(guessTopic(content));
    }
  }, [recordMessage, recordConversation, recordAnswer]); // eslint-disable-line react-hooks/exhaustive-deps

  const openUpgrade = useCallback(() => setUpgradeOpen(true), []);
  const closeUpgrade = useCallback(() => setUpgradeOpen(false), []);
  const stop = useCallback(() => aborts.current[stateRef.current.activeId]?.abort(), []);
  const finishStream = useCallback((msgId) => setStreaming((s) => (s?.msgId === msgId ? null : s)), []);

  const value = useMemo(() => {
    const conversations = [...state.conversations].sort(byRecent);
    const active = state.conversations.find((c) => c.id === state.activeId) || conversations[0];
    const isThinking = !!pending[active.id];
    const isStreaming = streaming?.convId === active.id;
    return {
      conversations, active, activeId: active.id, streaming, isThinking, isStreaming, isBusy: isThinking || isStreaming, loadError,
      limit, upgradeOpen, openUpgrade, closeUpgrade,
      send, newChat, selectChat, deleteChat, stop, finishStream, refresh,
    };
  }, [state, pending, streaming, loadError, limit, upgradeOpen, openUpgrade, closeUpgrade, send, newChat, selectChat, deleteChat, stop, finishStream, refresh]);

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
}
