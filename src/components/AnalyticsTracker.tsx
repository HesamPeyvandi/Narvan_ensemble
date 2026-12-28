"use client";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { useEffect } from "react";

// آمار بدون کوکی و بدون ذخیره‌سازی در مرورگر. همه‌چیز بعد از رندر و در پس‌زمینه ارسال می‌شود.
type Event = Record<string, unknown> & { type: string };
let firstView = true;
let errors = 0;

// رویدادها در صف می‌مانند و یک‌جا ارسال می‌شوند (درخواست کمتر = مصرف کمتر Vercel)
const queue: Event[] = [];
let timer: ReturnType<typeof setTimeout> | undefined;
let gone = false; // صفحه پنهان یا بسته شده

function flush() {
  clearTimeout(timer);
  timer = undefined;
  if (!queue.length) return;
  const body = JSON.stringify({ events: queue.splice(0, 20) });
  if (!navigator.sendBeacon?.("/api/collect", body)) fetch("/api/collect", { method: "POST", body, keepalive: true }).catch(() => {});
}

// when: "now" همین لحظه، "soon" تا چند ثانیه‌ی دیگر، "later" همراه ارسال بعدی
function send(e: Event, when: "now" | "soon" | "later" = "soon") {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.webdriver || nav.globalPrivacyControl) return;
  queue.push({ path: location.pathname, ...e });
  if (gone) queueMicrotask(flush);
  else if (when === "now" || queue.length >= 15) flush();
  else if (when === "soon") timer ??= setTimeout(flush, 5000);
}

// مدل و نسخه‌ی دستگاه (فقط مرورگرهای مبتنی بر کروم اعلام می‌کنند)
type Hints = { getHighEntropyValues(h: string[]): Promise<{ model?: string; platformVersion?: string }> };
let hints: Promise<{ model: string; osv: string }> | undefined;
const deviceHints = () =>
  (hints ??= Promise.resolve((navigator as Navigator & { userAgentData?: Hints }).userAgentData?.getHighEntropyValues(["model", "platformVersion"]))
    .then((h) => ({ model: h?.model ?? "", osv: h?.platformVersion ?? "" }))
    .catch(() => ({ model: "", osv: "" })));

const vital: Parameters<typeof useReportWebVitals>[0] = (m) => {
  if (["LCP", "CLS", "INP", "FCP", "TTFB"].includes(m.name)) send({ type: "vital", name: m.name, value: m.value }, "later");
};

// برچسب خوانا برای هر کلیک
function label(el: HTMLAnchorElement | HTMLButtonElement) {
  const text = (el.getAttribute("aria-label") || el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 60);
  if (el instanceof HTMLAnchorElement) {
    const url = new URL(el.href, location.href);
    if (url.protocol === "tel:") return "تماس تلفنی";
    if (url.host !== location.host) return /instagram/.test(url.host) ? "اینستاگرام" : /t\.me|telegram/.test(url.host) ? "تلگرام" : `لینک بیرونی: ${url.host}`;
    if (el.matches(".show")) return `کارت اجرا: ${el.querySelector("h2,h3")?.textContent?.slice(0, 60) ?? ""}`;
    if (el.closest(".members")) return `کارت عضو: ${el.querySelector("h2,h3")?.textContent ?? text}`;
    if (el.closest(".filters")) return `فیلتر: ${text}`;
    if (el.closest("header")) return `منو: ${text}`;
    if (el.closest(".vframe")) return `عنوان ویدیو: ${text}`;
    return text || url.pathname;
  }
  if (el.closest(".gallery")) return "بزرگ‌نمایی عکس";
  return text || "دکمه";
}

export function Analytics() {
  const path = usePathname();
  useReportWebVitals(vital);

  // بازدید، مدت ماندن و عمق اسکرول هر صفحه
  useEffect(() => {
    let since = document.visibilityState === "visible" ? (firstView ? 1 : performance.now()) : 0;
    let visibleMs = 0;
    let depth = 0;
    const measure = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      depth = Math.max(depth, h <= 0 ? 100 : Math.min(100, Math.round((scrollY / h) * 100)));
    };
    const view = setTimeout(async () => {
      const device = await deviceHints();
      const q = new URLSearchParams(location.search);
      send({
        type: document.querySelector(".notfound") ? "notfound" : "view", path, first: firstView, referrer: firstView ? document.referrer : "",
        utm_source: q.get("utm_source") ?? "", utm_medium: q.get("utm_medium") ?? "", utm_campaign: q.get("utm_campaign") ?? "",
        screen: `${screen.width}×${screen.height}`, lang: navigator.language, ...device,
      }, "now");
      firstView = false;
      measure();
    }, 600);
    // مدت ماندن تا این لحظه؛ leaving: "hidden" (رفتن به تب دیگر) یا "closed" (ترک صفحه)
    const report = (leaving: "" | "hidden" | "closed") => {
      if (since) visibleMs += performance.now() - since;
      since = 0;
      const seconds = Math.min(1800, Math.round(visibleMs / 1000));
      if (visibleMs >= 1000) {
        send({ type: "leave", path, value: seconds, name: String(depth), gone: leaving }, "later");
        visibleMs = 0;
      } else if (leaving) send({ type: "ping", path, gone: leaving }, "later");
    };
    const hide = () => {
      if (gone) return;
      report("hidden");
      gone = true;
      flush();
    };
    const close = () => {
      if (gone) send({ type: "bye", path, gone: "closed" }, "later");
      else report("closed");
      gone = true;
      flush();
    };
    const visibility = () => {
      if (document.visibilityState === "hidden") hide();
      else {
        gone = false;
        since = performance.now();
        send({ type: "ping", path }, "now"); // برگشت به سایت
      }
    };
    const beat = setInterval(() => { if (document.visibilityState === "visible") send({ type: "ping", path }, "now"); }, 120_000);
    addEventListener("scroll", measure, { passive: true });
    document.addEventListener("visibilitychange", visibility);
    addEventListener("pagehide", close);
    return () => {
      clearTimeout(view);
      clearInterval(beat);
      report("");
      removeEventListener("scroll", measure);
      document.removeEventListener("visibilitychange", visibility);
      removeEventListener("pagehide", close);
    };
  }, [path]);

  // کلیک‌ها و خطاها
  useEffect(() => {
    const click = (e: MouseEvent) => {
      const el = (e.target as Element).closest?.("a,button") as HTMLAnchorElement | HTMLButtonElement | null;
      if (el && !el.closest("dialog")) send({ type: "click", name: label(el) });
    };
    // داخل قاب آپارات دیده نمی‌شود؛ رفتن فوکوس به آن یعنی روی ویدیو کلیک شده است
    const blur = () => setTimeout(() => {
      const f = document.activeElement;
      if (f instanceof HTMLIFrameElement && f.src.includes("aparat")) send({ type: "click", name: `ویدیو: ${f.title.slice(0, 60)}` });
    }, 0);
    const fail = (message: string) => { if (message && errors++ < 5) send({ type: "error", name: message.slice(0, 160) }); };
    const onError = (e: ErrorEvent) => fail(e.message);
    const onReject = (e: PromiseRejectionEvent) => fail(String(e.reason?.message ?? e.reason));
    document.addEventListener("click", click, true);
    addEventListener("blur", blur);
    addEventListener("error", onError);
    addEventListener("unhandledrejection", onReject);
    return () => {
      document.removeEventListener("click", click, true);
      removeEventListener("blur", blur);
      removeEventListener("error", onError);
      removeEventListener("unhandledrejection", onReject);
    };
  }, []);
  return null;
}
