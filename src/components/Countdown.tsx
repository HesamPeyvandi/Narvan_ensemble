"use client";
import { useEffect, useState } from "react";

const fa = (n: number) => new Intl.NumberFormat("fa-IR", { minimumIntegerDigits: 2, useGrouping: false }).format(n);

export function Countdown({ target }: { target: string }) {
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const s = Math.max(0, Math.floor((new Date(target).getTime() - now) / 1000));
  const units = [["روز", Math.floor(s / 86400)], ["ساعت", Math.floor(s / 3600) % 24], ["دقیقه", Math.floor(s / 60) % 60], ["ثانیه", s % 60]] as const;
  const ordered = [...units].reverse(); // در راست‌به‌چپ: ثانیه راست‌ترین و روز چپ‌ترین
  return (
    <div className="countdown" role="timer" aria-label="زمان باقی‌مانده تا اجرا">
      {ordered.map(([label, n]) => (
        <div key={label} className="tile"><b suppressHydrationWarning>{fa(n)}</b><span>{label}</span></div>
      ))}
    </div>
  );
}
