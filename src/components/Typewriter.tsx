"use client";
import { useEffect, useState } from "react";

export function Typewriter({ text }: { text: string }) {
  const lines = text.split(/(?<=[،؛])\s*/);
  const total = lines.join("").length;
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(total);
      return;
    }
    let i = 0;
    let t: ReturnType<typeof setTimeout>;
    let stopped = false;
    const step = () => {
      if (stopped) return;
      setN(i);
      const done = i >= total;
      const wait = done ? 4000 : 110;
      i = done ? 0 : i + 1;
      t = setTimeout(step, wait);
    };
    // تایپ فقط بعد از آماده شدن فونت اصلی شروع می‌شود
    Promise.race([document.fonts.load('400 1em Ray'), new Promise((r) => setTimeout(r, 2500))]).then(step);
    return () => {
      stopped = true;
      clearTimeout(t);
    };
  }, [total]);
  let used = 0;
  return (
    <p className="slogan">
      <small className="sr">{text}</small>
      <noscript><style>{".slogan>span>span{visibility:visible!important}"}</style></noscript>
      {lines.map((line) => {
        const start = used;
        used += line.length;
        const shown = Math.max(0, Math.min(line.length, n - start));
        const typing = n < total && n >= start && n < used;
        return (
          <span key={line} aria-hidden="true">
            {line.slice(0, shown)}
            {typing && <i className="caret" />}
            <span style={{ visibility: "hidden" }}>{line.slice(shown)}</span>
          </span>
        );
      })}
    </p>
  );
}
