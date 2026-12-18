import { useEffect, useState } from "react";
import Robot from "../Robot";
import Icon from "../Icons";
import Markdown from "../Markdown";
import { formatTime } from "../../lib/dates";
import { cleanReply } from "../../lib/text";

export default function Message({ m, animate, onTick }) {
  const [copied, setCopied] = useState(false);
  const bot = m.role === "bot";
  const isError = m.kind === "error";

  // Keep the thread scrolled to the bottom while the answer streams in.
  useEffect(() => { if (bot) onTick?.(); }, [bot, m.text]); // eslint-disable-line react-hooks/exhaustive-deps

  const copy = async () => {
    try { await navigator.clipboard.writeText(cleanReply(m.text)); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch { /* clipboard blocked */ }
  };

  return (
    <div className={`msg msg--${m.role}`}>
      {bot && <Robot head className="msg__avatar" />}
      <div className="msg__body">
        {isError ? (
          <div className="msg__error" role="alert" dir="auto">
            <Icon name="alert" size={18} />
            <span>{m.text}</span>
          </div>
        ) : (
          <div className={`bubble bubble--${m.role} ${bot ? "bubble--md" : ""}`} dir={bot ? undefined : "auto"}>
            {bot ? <Markdown text={m.text} /> : m.text}
          </div>
        )}
        {m.notice && (
          <p className="msg__notice"><Icon name="alert" size={14} /> <span>{m.notice}</span></p>
        )}
        <div className="msg__meta">
          <time>{formatTime(m.createdAt)}</time>
          {bot && !isError && !animate && (
            <button className="mini-btn mini-btn--muted" onClick={copy} aria-label="Copy answer" title={copied ? "Copied" : "Copy answer"}>
              <Icon name={copied ? "check" : "copy"} size={15} />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
