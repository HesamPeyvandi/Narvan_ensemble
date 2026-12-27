import { fa } from "@/lib/analytics/report";

export function Empty() {
  return <p className="an-empty">هنوز داده‌ای نیست.</p>;
}

export function Bars({ title, items, unit = "" }: { title: string; items: { label: string; n: number; hint?: string }[]; unit?: string }) {
  const total = items.reduce((a, b) => a + b.n, 0);
  const max = Math.max(1, ...items.map((i) => i.n));
  return (
    <section className="card an-card">
      <h3>{title}</h3>
      {!items.length ? <Empty /> : (
        <ul className="an-bars">
          {items.map((i, k) => (
            <li key={k + i.label}>
              <span className="an-fill" style={{ width: `${(i.n / max) * 100}%` }} aria-hidden="true" />
              <span className="an-label" title={i.hint ?? i.label}><bdi>{i.label}</bdi></span>
              <span className="an-num">{fa(i.n)}{unit} <small>{fa(Math.round((i.n / total) * 100))}٪</small></span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export function Trend({ points }: { points: { label: string; views: number; visitors: number }[] }) {
  const max = Math.max(4, ...points.map((p) => p.views));
  const every = Math.max(1, Math.ceil(points.length / 8));
  return (
    <>
      <div className="an-legend"><span><i className="v" />بازدید صفحه</span><span><i className="u" />بازدیدکننده</span></div>
      <div className="an-trend" role="img" aria-label={`نمودار روند؛ بیشترین بازدید ${fa(max)}`}>
        <div className="an-axis" aria-hidden="true"><span>{fa(max)}</span><span>{fa(Math.round(max / 2))}</span><span>{fa(0)}</span></div>
        <div className="an-cols">
          {points.map((p, i) => (
            <div key={i} className="an-col" title={`${p.label}: ${fa(p.views)} بازدید، ${fa(p.visitors)} بازدیدکننده`}>
              <div className="an-stack">
                <b className="v" style={{ height: `${(p.views / max) * 100}%` }} />
                <b className="u" style={{ height: `${(p.visitors / max) * 100}%` }} />
              </div>
              <span>{i % every === 0 ? p.label : ""}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

const week = [[6, "شنبه"], [0, "یکشنبه"], [1, "دوشنبه"], [2, "سه‌شنبه"], [3, "چهارشنبه"], [4, "پنجشنبه"], [5, "جمعه"]] as const;
export function Heatmap({ cells }: { cells: { d: number; h: number; n: number }[] }) {
  const max = Math.max(1, ...cells.map((c) => c.n));
  const at = new Map(cells.map((c) => [`${c.d}-${c.h}`, c.n]));
  const best = [...cells].sort((a, b) => b.n - a.n)[0];
  return (
    <section className="card an-card">
      <h3>ساعت‌ها و روزهای شلوغ <small>به وقت تهران</small></h3>
      {!best ? <Empty /> : <p className="an-note">شلوغ‌ترین زمان: {week.find((w) => w[0] === best.d)?.[1]} ساعت {fa(best.h)} تا {fa((best.h + 1) % 24)}</p>}
      <div className="an-scroll" tabIndex={0} role="region" aria-label="نقشه‌ی ساعت‌های شلوغ">
        <table className="an-heat">
          <thead><tr><th><span className="an-sr">روز</span></th>{Array.from({ length: 24 }, (_, h) => <th key={h} scope="col">{h % 3 === 0 ? fa(h) : <span className="an-sr">{fa(h)}</span>}</th>)}</tr></thead>
          <tbody>
            {week.map(([d, name]) => (
              <tr key={d}><th scope="row">{name}</th>
                {Array.from({ length: 24 }, (_, h) => {
                  const n = at.get(`${d}-${h}`) ?? 0;
                  return <td key={h} title={`${name} ساعت ${fa(h)}: ${fa(n)} بازدید`} style={{ background: n ? `color-mix(in srgb, var(--turquoise) ${Math.round(18 + (n / max) * 82)}%, transparent)` : undefined }}><span className="an-sr">{fa(n)}</span></td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

// آستانه‌های رسمی Core Web Vitals
const vitalInfo: Record<string, { fa: string; good: number; poor: number; show: (v: number) => string }> = {
  LCP: { fa: "نمایش محتوای اصلی", good: 2500, poor: 4000, show: (v) => `${fa(v / 1000)} ثانیه` },
  INP: { fa: "پاسخ به لمس و کلیک", good: 200, poor: 500, show: (v) => `${fa(Math.round(v))} میلی‌ثانیه` },
  CLS: { fa: "پرش چیدمان", good: 0.1, poor: 0.25, show: (v) => fa(v) },
  FCP: { fa: "اولین نمایش", good: 1800, poor: 3000, show: (v) => `${fa(v / 1000)} ثانیه` },
  TTFB: { fa: "پاسخ سرور", good: 800, poor: 1800, show: (v) => `${fa(Math.round(v))} میلی‌ثانیه` },
};
export function Vitals({ rows }: { rows: { name: string; device: string; p75: number; n: number }[] }) {
  return (
    <div className="an-vitals">
      {Object.entries(vitalInfo).map(([name, info]) => (
        <section className="card an-card" key={name}>
          <h3>{info.fa} <small><bdi>{name}</bdi></small></h3>
          {(["mobile", "desktop"] as const).map((device) => {
            const r = rows.find((x) => x.name === name && x.device === device);
            const grade = !r ? "" : r.p75 <= info.good ? "good" : r.p75 <= info.poor ? "mid" : "bad";
            return (
              <p key={device} className="an-vital">
                <span>{device === "mobile" ? "موبایل" : "دسکتاپ"}</span>
                {r ? <><strong>{info.show(r.p75)}</strong><em className={grade}>{grade === "good" ? "خوب" : grade === "mid" ? "متوسط" : "ضعیف"}</em></> : <span className="an-muted">بدون داده</span>}
              </p>
            );
          })}
        </section>
      ))}
    </div>
  );
}
