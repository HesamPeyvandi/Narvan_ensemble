"use client";
import { useEffect, useState } from "react";

export function Typewriter({ text }: { text: string }) {
  const lines = text.split(/(?<=[،؛])\s*/);
  const total = lines.join("").length;
  const [n, setN] = useState(total); // بدون جاوااسکریپت متن کامل دیده می‌شود
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    setN(0);
    const t = setInterval(() => {
      setN(++i);
      if (i >= total) clearInterval(t);
    }, 90);
    return () => clearInterval(t);
  }, [total]);
  let used = 0;
  return (
    <p className="slogan" aria-label={text}>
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
