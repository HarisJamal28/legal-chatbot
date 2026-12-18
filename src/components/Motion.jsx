import { useEffect, useState } from "react";
import { useInView } from "../hooks";

// Fades and slides content up when scrolled into view.
export function Reveal({ as: Tag = "div", delay = 0, className = "", children, ...rest }) {
  const [ref, seen] = useInView();
  return (
    <Tag ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`} style={{ "--d": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

// Headline that rises word by word. Wrap words in *asterisks* for italics.
export function Split({ text }) {
  const tokens = text.match(/\*[^*]+\*\S*|\S+/g);
  return tokens.map((t, i) => {
    const m = t.match(/^\*(.+)\*(.*)$/);
    return (
      <span className="word" key={i}>
        <span style={{ "--w": i }}>{m ? <><em>{m[1]}</em>{m[2]}</> : t}</span>
      </span>
    );
  });
}

export function CountUp({ to, suffix = "", duration = 1600 }) {
  const [ref, seen] = useInView();
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let raf, t0;
    const step = (t) => {
      t0 ??= t;
      const p = Math.min((t - t0) / duration, 1);
      setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  return <span ref={ref}>{v.toLocaleString()}{suffix}</span>;
}
