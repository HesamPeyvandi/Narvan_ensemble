"use client";
import { useEffect, useState, type ComponentType } from "react";

// کد آمار (و سنجش سرعت) بعد از بارگذاری کامل صفحه و در زمان بیکاری مرورگر دانلود می‌شود تا روی سرعت سایت اثری نگذارد
export function Analytics() {
  const [Tracker, setTracker] = useState<ComponentType | null>(null);
  useEffect(() => {
    if (process.env.NEXT_PUBLIC_ANALYTICS === "off") return; // کلید خاموش کردن آمار (برای صرفه‌جویی در مصرف)
    let timer: ReturnType<typeof setTimeout>;
    const load = () => import("./AnalyticsTracker").then((m) => setTracker(() => m.Analytics)).catch(() => {});
    const start = () => { timer = setTimeout(() => ("requestIdleCallback" in window ? requestIdleCallback(load, { timeout: 2000 }) : load()), 200); };
    if (document.readyState === "complete") start();
    else addEventListener("load", start, { once: true });
    return () => { clearTimeout(timer); removeEventListener("load", start); };
  }, []);
  return Tracker ? <Tracker /> : null;
}
