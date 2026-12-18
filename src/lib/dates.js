const pad = (n) => String(n).padStart(2, "0");
export const dayKey = (d = new Date()) => {
  const x = new Date(d);
  return `${x.getFullYear()}-${pad(x.getMonth() + 1)}-${pad(x.getDate())}`;
};
const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };

// The last n days (oldest first), as Date objects.
export const lastDays = (n) =>
  Array.from({ length: n }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - (n - 1 - i)); return d; });

// Sidebar grouping label for a timestamp.
export function groupLabel(ts) {
  const diff = Math.round((startOfDay(new Date()) - startOfDay(ts)) / 86400000);
  if (diff <= 0) return "Today";
  if (diff === 1) return "Yesterday";
  if (diff <= 7) return "Previous 7 days";
  return "Earlier";
}
export const GROUP_ORDER = ["Today", "Yesterday", "Previous 7 days", "Earlier"];

export const formatTime = (ts) => new Date(ts).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
export const formatMonthYear = (ts) => new Date(ts).toLocaleDateString(undefined, { month: "long", year: "numeric" });

// Consecutive active days ending today (or yesterday, so a streak isn't lost before you open the app).
export function computeStreak(activity) {
  let streak = 0;
  const d = new Date();
  if (!activity[dayKey(d)]) d.setDate(d.getDate() - 1);
  while (activity[dayKey(d)]) { streak++; d.setDate(d.getDate() - 1); }
  return streak;
}

// "Saturday, 19 December 2026 at 5:00 AM GMT+5" in the user's own time zone.
export const formatDateTime = (ts) =>
  new Date(ts).toLocaleString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", timeZoneName: "short" });
