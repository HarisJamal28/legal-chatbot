// Messages for the rate-limit errors the backend sends (429 with a `code` and a reset time).
import { formatDateTime, formatTime } from "./dates";

// backend rule name -> kind
export const LIMIT_KINDS = { "ask-day": "daily", "ask-minute": "minute", "ask-all-users": "global" };

// Shown in the chat thread when a question is refused.
export function limitMessage({ kind, resetAt }) {
  if (kind === "daily") return `You've used all your free questions for today. You can ask again on ${formatDateTime(resetAt)}. Upgrade your plan to keep going right now.`;
  if (kind === "minute") return `You're sending questions too quickly. You can ask again at ${formatTime(resetAt)}.`;
  return `Our service has reached its daily capacity. Please try again on ${formatDateTime(resetAt)}.`;
}

// Shown in place of the message box while the user is blocked.
export function limitBanner({ kind, resetAt }) {
  if (kind === "daily") return `You've reached your free question limit. You can ask again on ${formatDateTime(resetAt)}.`;
  if (kind === "minute") return `Slow down a little. You can ask again at ${formatTime(resetAt)}.`;
  return `The service is at capacity. You can ask again on ${formatDateTime(resetAt)}.`;
}
