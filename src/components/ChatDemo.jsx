import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import StaggerText from "./StaggerText";
import Icon from "./Icons";
import Robot from "./Robot";
import { Reveal } from "./Motion";
import { DEMO_ERROR, getBotReply, isUrdu } from "../services/demoService";
import { useAuth } from "../context/AuthContext";
import { load, save } from "../lib/storage";
import { DISCLAIMER, SUGGESTIONS } from "../data/content";

const DEMO_LIMIT = 5;             // free demo questions for visitors without an account
const DEMO_KEY = "alc:demo-used"; // remembered in this browser, so a refresh doesn't reset it

const WELCOME = {
  role: "bot",
  text: "Assalam o Alaikum! I can help with questions about Pakistani law, in English or Urdu. What would you like to know?",
};

// Bot replies stream in word by word (same as the full chat page); user messages appear instantly.
function Message({ m, onTick }) {
  return (
    <div className={`bubble bubble--${m.role}`} dir="auto">
      {m.role === "bot" ? <StaggerText text={m.text} animate={!!m.animate} onTick={onTick} /> : m.text}
    </div>
  );
}

export default function ChatDemo() {
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const [used, setUsed] = useState(() => Number(load(DEMO_KEY, 0)) || 0);
  const locked = !user && used >= DEMO_LIMIT; // signed-in users aren't limited here
  const logRef = useRef(null);
  const sendRef = useRef();

  const scroll = () => { const el = logRef.current; if (el) el.scrollTop = el.scrollHeight; };
  useEffect(scroll, [messages, loading]);

  const send = async (text) => {
    const message = (text || "").trim();
    if (!message || loading || locked) return;
    setUsed(used + 1);
    save(DEMO_KEY, used + 1);
    setMessages((m) => [...m, { role: "user", text: message }]);
    setInput("");
    setLoading(true);
    try {
      const reply = await getBotReply(message);
      setMessages((m) => [...m, { role: "bot", text: reply, animate: true }]);
    } catch {
      setMessages((m) => [...m, { role: "bot", text: DEMO_ERROR[isUrdu(message) ? "ur" : "en"], animate: true }]);
    } finally {
      setLoading(false);
    }
  };

  // Lets other sections (e.g. Expertise) send a question into the chat
  sendRef.current = send;
  useEffect(() => {
    const h = (e) => sendRef.current(e.detail);
    window.addEventListener("ask", h);
    return () => window.removeEventListener("ask", h);
  }, []);

  return (
    <section id="chat" className="section chat">
      <div className="container chat__grid">
        <Reveal className="chat__intro">
          <p className="eyebrow">Try it now</p>
          <h2>Ask in plain <em>Urdu or English.</em></h2>
          <p>Choose a question or type your own. Answers point to the relevant law so you can check them.</p>
          <ul className="chat__chips">
            {SUGGESTIONS.map((s) => (
              <li key={s}><button onClick={() => send(s)} dir="auto" disabled={locked}>{s}</button></li>
            ))}
          </ul>
        </Reveal>

        <Reveal className="chatbox" delay={120}>
          <div className="chatbox__head">
            <Robot head className="chatbox__avatar" />
            <div><strong>Counsel</strong><small><i /> Online</small></div>
          </div>
          <div className="chatbox__log" ref={logRef} aria-live="polite">
            {messages.map((m, i) => <Message key={i} m={m} onTick={scroll} />)}
            {loading && <div className="bubble bubble--bot bubble--typing"><span /><span /><span /></div>}
          </div>
          {locked && !loading ? (
            <div className="chatbox__lock" role="status">
              <strong>That was your last free demo question.</strong>
              <p>Create a free account to keep going with the real assistant: your conversations are saved and you get full, detailed answers.</p>
              <div className="chatbox__lock-actions">
                <Link to="/register" className="btn btn--solid">Create free account <Icon name="up" size={16} /></Link>
                <Link to="/login" className="btn btn--ghost">Log in</Link>
              </div>
            </div>
          ) : (
            <form className="chatbox__form" onSubmit={(e) => { e.preventDefault(); send(input); }}>
              <input value={input} onChange={(e) => setInput(e.target.value)}
                placeholder="Type your legal question..." aria-label="Your question" dir="auto" disabled={locked} />
              <button type="submit" className="btn btn--solid is-send" disabled={loading || locked || !input.trim()} aria-label="Send">
                <Icon name="send" size={18} />
              </button>
            </form>
          )}
          <p className="chatbox__note">
            {!user && !locked && <strong>{DEMO_LIMIT - used} of {DEMO_LIMIT} free demo questions left. </strong>}
            {DISCLAIMER}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
