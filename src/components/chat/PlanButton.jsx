import Icon from "../Icons";
import { useAuth } from "../../context/AuthContext";
import { useChat } from "../../context/ChatContext";
import { normalizePlan, planLabel } from "../../data/content";

// Shows the user's plan and opens the plans popup. Free: an "Upgrade" button. Paid: a "Subscribed" badge.
export default function PlanButton({ variant = "side" }) {
  const { user } = useAuth();
  const { openUpgrade } = useChat();
  const plan = normalizePlan(user?.plan);
  const paid = plan !== "free";
  const label = planLabel(plan);

  if (variant === "header") {
    return paid ? (
      <button className="planchip planchip--paid" onClick={openUpgrade} title="You're subscribed. View plans" aria-label={`Subscribed to the ${label} plan. View plans`}>
        <Icon name="check" size={15} /> {label}
      </button>
    ) : (
      <button className="planchip planchip--upgrade" onClick={openUpgrade} aria-label="Upgrade your plan">
        <Icon name="up" size={15} /> Upgrade
      </button>
    );
  }

  return (
    <div className={`plancard ${paid ? "is-paid" : ""}`}>
      <div className="plancard__info">
        <small>{paid ? "Subscribed" : "Your plan"}</small>
        <strong>{paid && <Icon name="check" size={15} />}{label} plan</strong>
      </div>
      <button className="plancard__btn" onClick={openUpgrade}>{paid ? "View plans" : "Upgrade"}</button>
    </div>
  );
}
