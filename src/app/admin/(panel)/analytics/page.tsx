import Link from "next/link";
import { Bars, Empty, Heatmap, Trend, Vitals } from "@/components/admin/analytics/Charts";
import { AutoRefresh, UtmBuilder } from "@/components/admin/analytics/Tools";
import { countryName, deviceName, duration, fa, langName, sourceName, type Report } from "@/lib/analytics/report";
import { siteUrl } from "@/lib/site";
import { createClient } from "@/lib/supabase/server";

export const metadata = { title: "آمار بازدید" };

const ranges = { "1": "امروز", "7": "۷ روز", "30": "۳۰ روز", "90": "۹۰ روز" } as const;
const OFFSET = 3.5 * 3600_000; // تهران (بدون ساعت تابستانی)
const DAY = 86_400_000;

export default async function Analytics({ searchParams }: { searchParams: Promise<{ range?: string }> }) {
  const q = (await searchParams).range ?? "7";
  const range = (q in ranges ? q : "7") as keyof typeof ranges;
  const days = Number(range);
  const now = Date.now();
  const start = Math.floor((now + OFFSET) / DAY) * DAY - OFFSET - (days - 1) * DAY;

  const db = await createClient();
  const [{ data, error }, members, performances] = await Promise.all([
    db.rpc("analytics_report", { p_from: new Date(start).toISOString(), p_to: new Date(now).toISOString() }),
    db.from("members").select("id,slug,full_name"),
    db.from("performances").select("slug,title"),
  ]);
  const devices = await db.rpc("analytics_devices", { p_from: new Date(start).toISOString(), p_to: new Date(now).toISOString() });

  const head = (
    <div className="head">
      <h1>آمار بازدید</h1>
      <nav className="an-range" aria-label="بازه‌ی زمانی">
        {Object.entries(ranges).map(([k, label]) => <Link key={k} href={`/admin/analytics?range=${k}`} aria-current={k === range ? "true" : undefined}>{label}</Link>)}
      </nav>
    </div>
  );
  if (error || !data) {
    return <>{head}<p className="alert" role="alert">گزارش در دسترس نیست. اگر تازه این بخش را منتشر کرده‌ای، فایل <bdi>supabase/migrations/0005_analytics.sql</bdi> را در SQL Editor اجرا کن.</p></>;
  }
  const r = data as Report;
  const d = (devices.data ?? { models: [], versions: [] }) as { models: Report["os"]; versions: Report["os"] };
  const model = (l: string) => l.replace("(mobile)", "(موبایل)").replace("(desktop)", "(دسکتاپ)").replace("(tablet)", "(تبلت)");

  // نام خوانا برای هر آدرس
  const titles = new Map<string, string>([["/", "صفحه‌ی اصلی"], ["/members", "اعضا"], ["/performances", "آرشیو اجراها"]]);
  for (const m of members.data ?? []) { titles.set(`/members/${m.id}`, m.full_name); if (m.slug) titles.set(`/members/${m.slug}`, m.full_name); }
  for (const p of performances.data ?? []) titles.set(`/performances/${p.slug}`, p.title);
  const title = (path: string) => titles.get(path) ?? path;

  const day = new Intl.DateTimeFormat("fa-IR", { month: "numeric", day: "numeric", timeZone: "Asia/Tehran" });
  const points = days === 1
    ? Array.from({ length: 24 }, (_, h) => {
        const n = r.hours.filter((x) => x.h === h).reduce((a, x) => a + x.n, 0);
        return { label: fa(h), views: n, visitors: 0 };
      })
    : Array.from({ length: days }, (_, i) => {
        const at = start + i * DAY;
        const hit = r.daily.find((x) => x.day === new Date(at + OFFSET).toISOString().slice(0, 10));
        return { label: day.format(new Date(at + 3600_000)), views: hit?.views ?? 0, visitors: hit?.visitors ?? 0 };
      });

  const t = r.now, p = r.prev;
  const stat = (label: string, value: string, cur?: number, old?: number, lowerIsBetter = false) => {
    const change = cur !== undefined && old ? Math.round(((cur - old) / old) * 100) : null;
    return (
      <div className="card an-stat">
        <span>{label}</span>
        <strong>{value}</strong>
        {change === null ? <small className="an-muted">دوره‌ی قبل: بدون داده</small>
          : <small className={change === 0 ? "an-muted" : (change > 0) !== lowerIsBetter ? "up" : "down"}>{change > 0 ? "▲" : change < 0 ? "▼" : "●"} {fa(Math.abs(change))}٪ نسبت به دوره‌ی قبل</small>}
      </div>
    );
  };
  const perVisit = t.sessions ? (t.views ?? 0) / t.sessions : 0;
  const prevPerVisit = p.sessions ? (p.views ?? 0) / p.sessions : 0;
  const section = (prefix: string) => r.pages.filter((x) => x.path.startsWith(prefix)).slice(0, 8).map((x) => ({ label: title(x.path), n: x.views }));
  const list = (items: Report["entry"]) => items.map((x) => ({ label: title(x.label), n: x.n, hint: x.label }));

  return (
    <div className="an">
      <AutoRefresh />
      {head}
      <div className="card an-live">
        <span className={r.online ? "an-dot on" : "an-dot"} aria-hidden="true" />
        <strong>{fa(r.online)}</strong> نفر همین حالا در سایت
        <span className="an-chips">{r.live.map((x) => <span key={x.label}><bdi>{title(x.label)}</bdi> · {fa(x.n)}</span>)}</span>
      </div>
      <nav className="an-jump" aria-label="بخش‌های گزارش">
        {[["overview", "مرور"], ["sources", "منبع ورود"], ["audience", "بازدیدکنندگان"], ["pages", "صفحه‌ها"], ["behavior", "رفتار"], ["quality", "کیفیت"], ["tools", "لینک کمپین"]].map(([id, l]) => <a key={id} href={`#${id}`}>{l}</a>)}
      </nav>

      <h2 id="overview">مرور</h2>
      <div className="an-stats">
        {stat("بازدیدکننده", fa(t.visitors ?? 0), t.visitors ?? 0, p.visitors)}
        {stat("بازدید صفحه", fa(t.views ?? 0), t.views ?? 0, p.views)}
        {stat("صفحه در هر بازدید", fa(Math.round(perVisit * 10) / 10), perVisit, prevPerVisit)}
        {stat("میانگین ماندن", duration(t.seconds ?? 0), t.seconds ?? 0, p.seconds)}
        {stat("خروج بعد از یک صفحه", `${fa(t.bounce ?? 0)}٪`, t.bounce ?? 0, p.bounce, true)}
      </div>
      <section className="card an-card"><h3>{days === 1 ? "بازدید امروز به تفکیک ساعت" : "روند روزانه"}</h3><Trend points={points} /></section>
      <Heatmap cells={r.hours} />

      <h2 id="sources">منبع ورود</h2>
      <div className="an-grid">
        <Bars title="از کجا آمده‌اند" items={r.sources.map((x) => ({ label: sourceName[x.label] ?? x.label, n: x.n }))} />
        <Bars title="سایت‌های ارجاع‌دهنده" items={r.referrers} />
        <Bars title="کمپین‌ها (لینک برچسب‌دار)" items={r.campaigns.map((c) => ({ label: [c.source, c.campaign].filter(Boolean).join(" / "), n: c.n }))} />
      </div>

      <h2 id="audience">بازدیدکنندگان</h2>
      <div className="an-grid">
        <Bars title="دستگاه" items={r.device.map((x) => ({ label: deviceName[x.label] ?? x.label, n: x.n }))} />
        <Bars title="مدل دستگاه" items={d.models.map((x) => ({ label: model(x.label), n: x.n }))} />
        <Bars title="سیستم‌عامل" items={r.os} />
        <Bars title="نسخه‌ی سیستم‌عامل" items={d.versions} />
        <Bars title="مرورگر" items={r.browser} />
        <Bars title="کشور" items={r.country.map((x) => ({ label: countryName(x.label), n: x.n }))} />
        <Bars title="شهر" items={r.city.map((x) => ({ label: `${x.label} (${countryName(x.country)})`, n: x.n }))} />
        <Bars title="زبان مرورگر" items={r.lang.map((x) => ({ label: langName(x.label), n: x.n }))} />
        <Bars title="اندازه‌ی صفحه" items={r.screen} />
      </div>
      {devices.error && <p className="alert" role="alert">برای دیدن مدل دستگاه‌ها فایل <bdi>supabase/migrations/0006_analytics_devices.sql</bdi> را اجرا کن.</p>}
      <p className="an-note">مدل دقیق فقط برای اندروید با کروم و مرورگرهای مشابه معلوم است (به‌صورت کد مدل، مثل <bdi>SM-S918B</bdi>). آیفون فقط «iPhone» اعلام می‌کند و کامپیوترها مدل ندارند.</p>
      <p className="an-note">کشور و شهر تقریبی است و برای کسانی که VPN دارند (بیشتر کاربران داخل ایران) قابل‌اعتماد نیست.</p>

      <h2 id="pages">صفحه‌ها</h2>
      <section className="card an-card">
        <h3>پربازدیدترین صفحه‌ها</h3>
        {!r.pages.length ? <Empty /> : (
          <div className="an-scroll" tabIndex={0} role="region" aria-label="جدول صفحه‌ها">
            <table className="an-table">
              <thead><tr><th scope="col">صفحه</th><th scope="col">بازدید</th><th scope="col">بازدیدکننده</th><th scope="col">میانگین ماندن</th><th scope="col">عمق اسکرول</th></tr></thead>
              <tbody>
                {r.pages.slice(0, 15).map((x) => (
                  <tr key={x.path}><th scope="row"><bdi>{title(x.path)}</bdi></th><td>{fa(x.views)}</td><td>{fa(x.visitors)}</td><td>{x.seconds === null ? "—" : duration(x.seconds)}</td><td>{x.scroll === null ? "—" : `${fa(x.scroll)}٪`}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
      <div className="an-grid">
        <Bars title="محبوب‌ترین اعضا" items={section("/members/")} />
        <Bars title="محبوب‌ترین اجراها" items={section("/performances/")} />
        <Bars title="صفحه‌ی ورود" items={list(r.entry)} />
        <Bars title="صفحه‌ی خروج" items={list(r.exit)} />
      </div>

      <h2 id="behavior">رفتار</h2>
      <div className="an-grid wide">
        <Bars title="کلیک‌ها" items={r.clicks} />
        <section className="card an-card">
          <h3>مسیرهای پرتکرار</h3>
          {!r.trails.length ? <Empty /> : (
            <ol className="an-trails">
              {r.trails.map((x, i) => (
                <li key={i}><span>{x.steps.map((s, k) => <bdi key={k}>{title(s)}</bdi>)}</span><em>{fa(x.n)} بار</em></li>
              ))}
            </ol>
          )}
        </section>
      </div>

      <h2 id="quality">کیفیت فنی</h2>
      <p className="an-note">سرعت روی دستگاه واقعی بازدیدکنندگان (صدک ۷۵: از هر چهار بازدید، سه تا بهتر از این عدد بوده‌اند).</p>
      <Vitals rows={r.vitals} />
      <div className="an-grid wide">
        <Bars title="خطاهای مرورگر" items={r.errors.map((x) => ({ label: x.label, n: x.n, hint: `${title(x.path)}: ${x.label}` }))} />
        <Bars title="آدرس‌های پیدا نشده (۴۰۴)" items={r.notfound} />
      </div>

      <h2 id="tools">لینک کمپین</h2>
      <section className="card an-card">
        <p className="an-note">لینکی که در اینستاگرام، تلگرام یا پوستر می‌گذاری را اینجا بساز تا بدانی هر کدام چند نفر آورده‌اند.</p>
        <UtmBuilder site={siteUrl} />
      </section>
      <p className="an-note">آمار بدون کوکی و بدون ذخیره‌ی IP است؛ بازدیدهای خودت (وقتی وارد پنل هستی) و ربات‌ها شمرده نمی‌شوند. داده‌ها ۱۸۰ روز نگه داشته می‌شوند. «بازدیدکننده» هر روز از نو شمرده می‌شود.</p>
    </div>
  );
}
