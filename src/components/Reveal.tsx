"use client";
import { useEffect, useRef, type ReactNode } from "react";

const seen = new Set<string>(); // هر کارت فقط بار اول انیمیشن دارد

export function Reveal({ id, children }: { id: string; children: ReactNode }) {
  const ref = useRef<HTMLLIElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (seen.has(id)) return;
    el.classList.add("armed");
    // همه‌ی رویدادهای صف را بررسی می‌کنیم؛ اگر فقط اولی خوانده شود و «دیده‌نشده» باشد، با اسکرول سریع کارت برای همیشه مخفی می‌ماند
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      el.classList.add("in");
      seen.add(id);
      io.disconnect();
    }, { threshold: 0.15 });
    io.observe(el);
    return () => io.disconnect();
  }, [id]);
  return <li ref={ref}>{children}</li>;
}
