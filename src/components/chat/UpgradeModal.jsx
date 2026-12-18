import { useEffect, useRef, useState } from "react";
import Icon from "../Icons";
import { useAuth } from "../../context/AuthContext";
import { useChat } from "../../context/ChatContext";
import { CURRENCY, PLANS, PLAN_RANK, normalizePlan, planLabel } from "../../data/content";
import { formatDateTime } from "../../lib/dates";
import { startCheckout } from "../../services/billingService";

const FOCUSABLE = 'button:not([disabled]), [href], input, [tabindex]:not([tabindex="-1"])';

// The plans popup. Opens from the Upgrade / plan buttons, or automatically when a free user runs out of questions.
// Close it with the X, Escape, or by clicking outside it.
export default function UpgradeModal() {
  const { user } = useAuth();
  const { limit, upgradeOpen, closeUpgrade } = useChat();
  const [yearly, setYearly] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState("");
  const dialog = useRef(null);

  const plan = normalizePlan(user?.plan);
  const paid = plan !== "free";
  const label = planLabel(plan);
  const limitHit = limit?.kind === "daily";

  useEffect(() => {
    if (!upgradeOpen) return undefined;
    const previous = document.activeElement;
    dialog.current?.focus();
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key === "Escape") closeUpgrade();
      if (e.key === "Tab") { // keep focus inside the dialog
        const items = [...dialog.current.querySelectorAll(FOCUSABLE)];
        if (!items.length) return;
        const first = items[0]; const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; previous?.focus?.(); };
  }, [upgradeOpen, closeUpgrade]);

  if (!upgradeOpen) return null;

  const choose = async (p) => {
    setBusy(p.id); setError("");
    try { await startCheckout({ plan: p.id, yearly }); }
    catch (err) { setError(err.message); }
    finally { setBusy(""); }
  };

  let lead;
  if (limitHit) {
    lead = (
      <>
        {paid ? "You've reached today's question limit." : "You've used all your free questions for today."}{" "}
        You can ask again on <strong>{formatDateTime(limit.resetAt)}</strong>{paid ? "." : ", or upgrade now and carry on right away."}
      </>
    );
  } else {
    lead = paid ? `You're subscribed to the ${label} plan. You can switch plans any time.` : "You're on the Free plan. Upgrade any time. Switch or cancel whenever you like.";
  }

  return (
    <div className="modal" onMouseDown={(e) => { if (e.target === e.currentTarget) closeUpgrade(); }}>
      <div className="modal__dialog" role="dialog" aria-modal="true" aria-labelledby="upgrade-title" tabIndex={-1} ref={dialog}>
        <button className="icon-btn modal__close" onClick={closeUpgrade} aria-label="Close"><Icon name="close" size={22} /></button>

        <p className="eyebrow">{limitHit ? "Daily limit reached" : "Plans"}</p>
        <h2 id="upgrade-title">
          {limitHit ? <>Keep the conversation <em>going.</em></> : paid ? <>Your <em>subscription.</em></> : <>Choose your <em>plan.</em></>}
        </h2>
        <p className="modal__lead">{lead}</p>
        <div className="modal__controls">
          <p className={`modal__current ${paid ? "is-paid" : ""}`}>
            {paid ? <><Icon name="check" size={14} /> Subscribed: <strong>{label}</strong></> : <>Your current plan: <strong>Free</strong></>}
          </p>
          <div className={`toggle ${yearly ? "is-yearly" : ""}`} role="group" aria-label="Billing period">
            <span className="toggle__pill" />
            <button onClick={() => setYearly(false)} aria-pressed={!yearly}>Monthly</button>
            <button onClick={() => setYearly(true)} aria-pressed={yearly}>Yearly</button>
          </div>
        </div>

        {error && <p className="notice notice--error" role="alert">{error}</p>}

        <div className="modal__plans">
          {PLANS.map((p) => {
            const price = yearly ? p.yearly : p.monthly;
            const current = p.id === plan;
            const action = current ? "Subscribed" : PLAN_RANK[p.id] > PLAN_RANK[plan] ? `Upgrade to ${p.name}` : `Switch to ${p.name}`;
            return (
              <div key={p.id} className={`plan ${p.featured ? "plan--featured" : ""} ${current ? "plan--current" : ""}`}>
                {current && <span className="plan__badge"><Icon name="check" size={13} /> Subscribed</span>}
                <h3>{p.name}</h3>
                <p className="plan__price"><strong>{CURRENCY}{price.toLocaleString()}</strong><span>/ {yearly ? "year" : "month"}</span></p>
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <button className={`btn ${p.featured ? "btn--light" : "btn--solid"}`} onClick={() => choose(p)} disabled={current || !!busy}>
                  {busy === p.id ? "Please wait…" : current ? <><Icon name="check" size={16} /> {action}</> : <>{action} <Icon name="up" size={16} /></>}
                </button>
              </div>
            );
          })}
        </div>

        {limitHit && <button className="link modal__later" onClick={closeUpgrade}>Maybe later. I'll wait until the limit resets.</button>}
      </div>
    </div>
  );
}
