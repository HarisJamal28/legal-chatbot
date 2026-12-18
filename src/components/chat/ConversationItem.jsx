import { useEffect, useRef, useState } from "react";
import Icon from "../Icons";

// One sidebar row. Delete is two-step (trash -> tick/cross) and then the row collapses away.
export default function ConversationItem({ convo, active, onSelect, onDelete }) {
  const [confirming, setConfirming] = useState(false);
  const [removing, setRemoving] = useState(false);
  const done = useRef(false);

  useEffect(() => {
    if (!confirming) return;
    const t = setTimeout(() => setConfirming(false), 3500);
    return () => clearTimeout(t);
  }, [confirming]);

  const finish = () => { if (!done.current) { done.current = true; onDelete(convo.id); } };
  useEffect(() => {
    if (!removing) return;
    const t = setTimeout(finish, 700); // safety net if transitionend never fires
    return () => clearTimeout(t);
  }, [removing]); // eslint-disable-line

  const startRemove = () => { setConfirming(false); setRemoving(true); };

  return (
    <li
      className={`convo ${active ? "is-active" : ""} ${removing ? "is-removing" : ""}`}
      onTransitionEnd={(e) => { if (removing && e.target === e.currentTarget && e.propertyName === "grid-template-rows") finish(); }}
    >
      <div className="convo__clip">
        <div className={`convo__row ${confirming ? "is-confirming" : ""}`}>
          <button className="convo__main" onClick={() => onSelect(convo.id)} aria-current={active ? "true" : undefined}>
            <Icon name="chat" size={17} />
            <span dir="auto">{convo.title}</span>
          </button>
          <div className="convo__actions">
            {confirming ? (
              <>
                <button className="mini-btn mini-btn--danger" onClick={startRemove} aria-label="Confirm delete" title="Confirm delete"><Icon name="check" size={16} /></button>
                <button className="mini-btn" onClick={() => setConfirming(false)} aria-label="Cancel" title="Cancel"><Icon name="close" size={16} /></button>
              </>
            ) : (
              <button className="mini-btn" onClick={() => setConfirming(true)} aria-label={`Delete conversation: ${convo.title}`} title="Delete conversation"><Icon name="trash" size={16} /></button>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}
