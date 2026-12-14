"use client";
import { useEffect, useRef } from "react";

export function Divider() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.classList.add("armed");
    const io = new IntersectionObserver(([e]) => el.classList.toggle("in", e.isIntersecting), { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className="wrap divider-box" aria-hidden="true"><div className="divider" /></div>;
}
