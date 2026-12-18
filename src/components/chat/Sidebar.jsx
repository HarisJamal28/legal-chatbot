import { useMemo } from "react";
import { Link } from "react-router-dom";
import Icon, { Crescent } from "../Icons";
import ConversationItem from "./ConversationItem";
import UserMenu from "./UserMenu";
import PlanButton from "./PlanButton";
import { useChat } from "../../context/ChatContext";
import { GROUP_ORDER, groupLabel } from "../../lib/dates";
import { BRAND } from "../../data/content";

export default function Sidebar({ open, onClose }) {
  const { conversations, activeId, newChat, selectChat, deleteChat } = useChat();

  const groups = useMemo(() => {
    const map = {};
    conversations.forEach((c) => { (map[groupLabel(c.updatedAt)] ||= []).push(c); });
    return GROUP_ORDER.filter((g) => map[g]).map((g) => [g, map[g]]);
  }, [conversations]);

  return (
    <>
      <div className={`scrim ${open ? "is-open" : ""}`} onClick={onClose} />
      <aside className={`side ${open ? "is-open" : ""}`} aria-label="Conversations">
        <div className="side__top">
          <div className="side__bar">
            <Link to="/" className="side__brand"><Crescent /> {BRAND}</Link>
            <button className="icon-btn side__close" onClick={onClose} aria-label="Close sidebar"><Icon name="close" size={22} /></button>
          </div>
          <button className="btn btn--light side__new" onClick={() => { newChat(); onClose(); }}>
            <Icon name="plus" size={18} /> New chat
          </button>
        </div>

        <nav className="side__list">
          {groups.map(([label, items]) => (
            <section key={label}>
              <h2 className="side__label">{label}</h2>
              <ul>
                {items.map((c) => (
                  <ConversationItem key={c.id} convo={c} active={c.id === activeId}
                    onSelect={(id) => { selectChat(id); onClose(); }} onDelete={deleteChat} />
                ))}
              </ul>
            </section>
          ))}
        </nav>

        <div className="side__foot"><PlanButton /><UserMenu /></div>
      </aside>
    </>
  );
}
