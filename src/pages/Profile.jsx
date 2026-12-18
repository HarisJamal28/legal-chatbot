import { Link, useNavigate } from "react-router-dom";
import Avatar from "../components/Avatar";
import Icon, { Crescent } from "../components/Icons";
import { CountUp, Reveal } from "../components/Motion";
import { useAuth } from "../context/AuthContext";
import { useStats } from "../context/StatsContext";
import { useChat } from "../context/ChatContext";
import { computeStreak, dayKey, formatMonthYear, lastDays } from "../lib/dates";
import useTitle from "../lib/useTitle";
import { BRAND } from "../data/content";

function timeIn(seconds) {
  const m = Math.floor(seconds / 60);
  return m < 60 ? { h: 0, m } : { h: Math.floor(m / 60), m: m % 60 };
}

export default function Profile() {
  useTitle("Profile | AILegalChatbot");
  const { user, logout } = useAuth();
  const { stats } = useStats();
  const { conversations } = useChat();
  const nav = useNavigate();

  const signOut = () => { nav("/", { replace: true }); logout(); };

  const streak = computeStreak(stats.activity);
  const activeDays = Object.keys(stats.activity).length;
  const t = timeIn(stats.seconds);
  const saved = conversations.filter((c) => c.messages.length).length;
  const avg = stats.conversations ? (stats.messages / stats.conversations).toFixed(1) : "0";

  const metrics = [
    { icon: "chat", label: "Conversations started", value: <CountUp to={stats.conversations} />, hint: `${saved} saved right now` },
    { icon: "send", label: "Questions asked", value: <CountUp to={stats.messages} />, hint: `${avg} per conversation` },
    { icon: "pulse", label: "Times active", value: <CountUp to={stats.sessions} />, hint: "Sessions since you joined" },
    { icon: "calendar", label: "Active days", value: <CountUp to={activeDays} />, hint: "Days you opened the app" },
    { icon: "flame", label: "Day streak", value: <CountUp to={streak} />, hint: streak > 1 ? "Keep it going" : "Come back tomorrow to start one" },
    { icon: "clock", label: "Time in app", value: t.h ? <><CountUp to={t.h} suffix="h" /> <span className="metric__small">{t.m}m</span></> : <CountUp to={t.m} suffix=" min" />, hint: "While this tab is open" },
  ];

  const days = lastDays(14).map((d) => ({ d, n: stats.activity[dayKey(d)]?.messages || 0, today: dayKey(d) === dayKey() }));
  const peak = Math.max(1, ...days.map((x) => x.n));
  const hasActivity = days.some((x) => x.n);

  const topics = Object.entries(stats.topics).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const topMax = topics[0]?.[1] || 1;

  return (
    <div className="profile">
      <header className="profile__bar container">
        <Link to="/app" className="profile__back"><Icon name="back" size={18} /> Back to chat</Link>
        <Link to="/" className="profile__brand"><Crescent /> {BRAND}</Link>
        <button className="btn btn--ghost" onClick={signOut}><Icon name="logout" size={18} /> Log out</button>
      </header>

      <section className="profile__hero">
        <div className="container profile__id">
          <Avatar name={user.name} size={96} />
          <div>
            <p className="eyebrow"><Crescent size={16} /> Your profile</p>
            <h1 dir="auto">{user.name}</h1>
            <p className="profile__meta">
              <span><Icon name="mail" size={16} /> {user.email}</span>
              <span><Icon name="calendar" size={16} /> Member since {formatMonthYear(user.createdAt)}</span>
            </p>
          </div>
        </div>
      </section>

      <div className="container profile__body">
        <Reveal className="section__head section__head--left">
          <h2>Your <em>activity</em></h2>
          <p>A look at how you use the assistant. These figures are kept on this device.</p>
        </Reveal>

        <ul className="metrics">
          {metrics.map((m, n) => (
            <Reveal as="li" delay={n * 70} className="metric" key={m.label}>
              <Icon name={m.icon} size={22} />
              <strong>{m.value}</strong>
              <span className="metric__label">{m.label}</span>
              <small>{m.hint}</small>
            </Reveal>
          ))}
        </ul>

        <div className="profile__split">
          <Reveal className="panel">
            <h3>Questions, last 14 days</h3>
            <div className="bars" role="img" aria-label="Questions asked per day over the last 14 days">
              {days.map(({ d, n, today }) => (
                <div className={`bars__col ${today ? "is-today" : ""}`} key={d.toISOString()} title={`${d.toLocaleDateString(undefined, { month: "short", day: "numeric" })}: ${n} question${n === 1 ? "" : "s"}`}>
                  <span className="bars__n">{n || ""}</span>
                  <div className="bars__track"><i style={{ "--h": `${(n / peak) * 100}%` }} /></div>
                  <span className="bars__day">{d.toLocaleDateString(undefined, { weekday: "narrow" })}</span>
                </div>
              ))}
            </div>
            {!hasActivity && <p className="panel__empty">Your activity will appear here as you ask questions.</p>}
          </Reveal>

          <Reveal className="panel" delay={100}>
            <h3>What you ask about</h3>
            {topics.length ? (
              <ul className="topics">
                {topics.map(([name, n]) => (
                  <li key={name}>
                    <span>{name}</span><b>{n}</b>
                    <div className="topics__track"><i style={{ "--w": `${(n / topMax) * 100}%` }} /></div>
                  </li>
                ))}
              </ul>
            ) : <p className="panel__empty">No topics yet. Ask your first question and they will show up here.</p>}
          </Reveal>
        </div>

        <Reveal className="profile__cta">
          <div>
            <h3>Ready for your next question?</h3>
            <p>Your conversations are saved in the sidebar of the chat.</p>
          </div>
          <Link to="/app" className="btn btn--solid">Open chat <Icon name="up" size={16} /></Link>
        </Reveal>
      </div>
    </div>
  );
}
