import { useEffect, useRef, useState } from "react";
import Icon from "../Icons";
import { useChat } from "../../context/ChatContext";
import { DISCLAIMER } from "../../data/content";
import { limitBanner } from "../../lib/limits";
import { useAuth } from "../../context/AuthContext";
import { normalizePlan } from "../../data/content";

export default function Composer({ onSend }) {
  const { activeId, isThinking, isStreaming, send, stop, limit, openUpgrade } = useChat();
  const { user } = useAuth();
  const [text, setText] = useState("");
  const ref = useRef(null);

  // Grow with content, up to ~6 lines.
  useEffect(() => {
    const el = ref.current; if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  }, [text]);

  // Focus when switching chats (desktop only, so phones don't pop the keyboard).
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) ref.current?.focus();
  }, [activeId]);

  const submit = (e) => {
    e?.preventDefault();
    if (!text.trim() || isThinking || isStreaming) return;
    onSend?.();
    send(text);
    setText("");
  };

  const onKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) submit(e);
  };

  return (
    <div className="composer">
      {limit ? (
        <div className="composer__blocked" role="status">
          <Icon name="clock" size={20} />
          <p>{limitBanner(limit)}</p>
          {limit.kind === "daily" && normalizePlan(user?.plan) === "free" && <button type="button" className="btn btn--solid" onClick={openUpgrade}>View plans</button>}
        </div>
      ) : (
      <form className="composer__box" onSubmit={submit}>
        <textarea ref={ref} rows={1} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={onKeyDown}
          placeholder="Type your legal question..." aria-label="Your question" dir="auto" />
        {isStreaming ? (
          <button type="button" className="btn btn--solid btn--icon is-stop" onClick={stop} aria-label="Stop response" title="Stop response">
            <Icon name="stop" size={18} />
          </button>
        ) : (
          <button type="submit" className="btn btn--solid btn--icon is-send" disabled={isThinking || !text.trim()} aria-label="Send message" title="Send message">
            <Icon name="send" size={18} />
          </button>
        )}
      </form>
      )}
      <p className="composer__note">{DISCLAIMER}</p>
    </div>
  );
}
