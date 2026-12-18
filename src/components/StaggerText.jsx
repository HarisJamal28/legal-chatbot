import { useEffect, useMemo, useRef, useState } from "react";

// Streams text in word by word. Each word fades in (ease-in-out) with a natural stagger:
// short random jitter per word and longer pauses after punctuation.
// animate=false renders the full text immediately.
export default function StaggerText({ text, animate = false, onDone, onTick }) {
  const parts = useMemo(() => text.match(/\s+|\S+/g) ?? [], [text]);
  const spoken = useMemo(() => parts.filter((p) => /\S/.test(p)), [parts]);
  const total = spoken.length;

  const [shown, setShown] = useState(animate ? 0 : total);
  const initial = useRef(animate ? 0 : total); // words present at mount render without animation
  const doneRef = useRef(onDone); doneRef.current = onDone;
  const tickRef = useRef(onTick); tickRef.current = onTick;

  useEffect(() => {
    if (!animate) { setShown(total); return; }
    if (total === 0) { doneRef.current?.(); return; }
    let n = 0, t;
    const step = () => {
      n += 1;
      setShown(n);
      if (n >= total) { doneRef.current?.(); return; }
      const w = spoken[n - 1];
      const pause = /[.!?؟۔]$/.test(w) ? 220 : /[,;:،]$/.test(w) ? 110 : 0;
      t = setTimeout(step, 34 + Math.random() * 28 + pause);
    };
    t = setTimeout(step, 60);
    return () => clearTimeout(t);
  }, [animate, total, spoken]);

  useEffect(() => { tickRef.current?.(); }, [shown]);

  let wi = 0;
  return parts.map((p, i) => {
    if (!/\S/.test(p)) return wi < shown ? p : null;       // whitespace appears with the next word
    const idx = wi++;
    return idx < shown
      ? <span key={i} className={`tok ${idx < initial.current ? "tok--static" : ""}`}>{p}</span>
      : null;
  });
}
