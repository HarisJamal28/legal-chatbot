import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import Robot from "../Robot";
import Icon from "../Icons";
import Message from "./Message";
import Welcome from "./Welcome";
import Composer from "./Composer";
import PlanButton from "./PlanButton";
import { useChat } from "../../context/ChatContext";

export default function ChatWindow({ onOpenSidebar }) {
  const { active, activeId, streaming, isThinking, send, loadError, refresh } = useChat();
  const scrollRef = useRef(null);
  const stick = useRef(true); // keep following new text unless the user scrolls up
  const messages = active.messages;

  const toBottom = useCallback(() => {
    const el = scrollRef.current;
    if (el && stick.current) el.scrollTop = el.scrollHeight;
  }, []);

  const onScroll = () => {
    const el = scrollRef.current;
    stick.current = el.scrollHeight - el.scrollTop - el.clientHeight < 120;
  };

  useLayoutEffect(() => { stick.current = true; toBottom(); }, [activeId, toBottom]);
  useEffect(() => {
    if (messages[messages.length - 1]?.role === "user") stick.current = true;
    toBottom();
  }, [messages.length, isThinking, toBottom]);

  return (
    <main className="cmain">
      <header className="cmain__head">
        <button className="icon-btn cmain__menu" onClick={onOpenSidebar} aria-label="Open conversations"><Icon name="menu" size={22} /></button>
        <Robot head className="cmain__avatar" />
        <div>
          <strong dir="auto">{messages.length ? active.title : "New conversation"}</strong>
          <small><i /> Counsel · Online</small>
        </div>
        <div className="cmain__plan"><PlanButton variant="header" /></div>
      </header>

      {loadError && (
        <p className="notice notice--error" role="alert" style={{ margin: "0.75rem 1rem 0" }}>
          {loadError} <button className="link" onClick={refresh}>Retry</button>
        </p>
      )}

      <div className="cmain__scroll" ref={scrollRef} onScroll={onScroll}>
        {messages.length === 0 ? (
          <Welcome key={activeId} onAsk={send} />
        ) : (
          <div className="thread" aria-live="polite" key={activeId}>
            {messages.map((m) => (
              <Message key={m.id} m={m} animate={streaming?.msgId === m.id}
                onTick={toBottom} />
            ))}
            {isThinking && (
              <div className="msg msg--bot">
                <Robot head className="msg__avatar" />
                <div className="msg__body"><div className="bubble bubble--bot bubble--typing"><span /><span /><span /></div></div>
              </div>
            )}
          </div>
        )}
      </div>

      <Composer />
    </main>
  );
}
