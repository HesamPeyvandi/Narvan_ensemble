export type Count = { label: string; n: number };
export type Totals = { visitors?: number; views?: number; sessions?: number; seconds?: number; bounce?: number };
export type Report = {
  now: Totals; prev: Totals; online: number; live: Count[];
  daily: { day: string; views: number; visitors: number }[]; hours: { d: number; h: number; n: number }[];
  sources: Count[]; referrers: Count[]; campaigns: { source: string; medium: string; campaign: string; n: number; views: number }[];
  device: Count[]; os: Count[]; browser: Count[]; screen: Count[]; lang: Count[]; country: Count[]; city: (Count & { country: string })[];
  pages: { path: string; views: number; visitors: number; seconds: number | null; scroll: number | null }[];
  entry: Count[]; exit: Count[]; trails: { steps: string[]; n: number }[]; clicks: Count[];
  vitals: { name: string; device: string; p75: number; n: number }[];
  errors: (Count & { path: string; last: string })[]; notfound: Count[];
};

export const fa = (n: number) => new Intl.NumberFormat("fa-IR", { maximumFractionDigits: 2 }).format(n);
export const duration = (s: number) => (s < 60 ? `${fa(Math.round(s))} ثانیه` : `${fa(Math.floor(s / 60))}:${fa(Math.round(s % 60)).padStart(2, "۰")} دقیقه`);
const names = (type: "region" | "language") => new Intl.DisplayNames(["fa"], { type, fallback: "code" });
export const countryName = (c: string) => { try { return names("region").of(c) ?? c; } catch { return c; } };
export const langName = (l: string) => { try { return names("language").of(l) ?? l; } catch { return l; } };
export const sourceName: Record<string, string> = { direct: "مستقیم", google: "گوگل", instagram: "اینستاگرام", telegram: "تلگرام", search: "موتورهای جستجوی دیگر", campaign: "لینک کمپین", other: "سایت‌های دیگر" };
export const deviceName: Record<string, string> = { mobile: "موبایل", desktop: "دسکتاپ", tablet: "تبلت" };
