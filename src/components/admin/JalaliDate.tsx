"use client";
import { useState } from "react";

const fmt = new Intl.DateTimeFormat("en-US-u-ca-persian", { year: "numeric", month: "numeric", day: "numeric", timeZone: "UTC" });
function parts(d: Date) {
  const p = Object.fromEntries(fmt.formatToParts(d).map((x) => [x.type, parseInt(x.value)]));
  return [p.year, p.month, p.day];
}
function toIso(y: number, m: number, d: number) {
  const day = new Date(Date.UTC(y + 621, 2, 15));
  for (let i = 0; i < 400; i++, day.setUTCDate(day.getUTCDate() + 1)) {
    const [a, b, c] = parts(day);
    if (a === y && b === m && c === d) return day.toISOString().slice(0, 10);
  }
  return "";
}
const months = "فروردین اردیبهشت خرداد تیر مرداد شهریور مهر آبان آذر دی بهمن اسفند".split(" ");

export function JalaliDate({ name, initial }: { name: string; initial: string }) {
  const [[y, m, d], set] = useState(() => parts(initial ? new Date(initial) : new Date()));
  const iso = toIso(y, m, d);
  return (
    <span className="row">
      <input type="hidden" name={name} value={iso} />
      <select aria-label="روز" value={d} onChange={(e) => set([y, m, +e.target.value])}>{Array.from({ length: 31 }, (_, i) => <option key={i} value={i + 1}>{(i + 1).toLocaleString("fa-IR")}</option>)}</select>
      <select aria-label="ماه" value={m} onChange={(e) => set([y, +e.target.value, d])}>{months.map((n, i) => <option key={n} value={i + 1}>{n}</option>)}</select>
      <input aria-label="سال" type="number" min={1300} max={1500} value={y} onChange={(e) => set([+e.target.value, m, d])} />
      {!iso && <small role="alert">این تاریخ وجود ندارد</small>}
    </span>
  );
}
