"use client";
import { useRef, useState } from "react";

export function Gallery({ photos }: { photos: { id: string; src: string; caption: string }[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const start = useRef(0);
  const go = (n: number) => setI((n + photos.length) % photos.length);
  if (!photos.length) return <p className="empty">[عکسی برای این اجرا ثبت نشده است]</p>;
  return (
    <>
      <div className="gallery">
        {photos.map((p, n) => (
          <button key={p.id} onClick={() => { setI(n); dialog.current?.showModal(); }} aria-label={p.caption || "بزرگ‌نمایی عکس"}>
            <img src={p.src} alt={p.caption} loading="lazy" />
          </button>
        ))}
      </div>
      <dialog ref={dialog} onPointerDown={(e) => (start.current = e.clientX)} onPointerUp={(e) => { const dx = e.clientX - start.current; if (Math.abs(dx) > 60) go(i + (dx > 0 ? 1 : -1)); }} onKeyDown={(e) => { if (e.key === "ArrowLeft") go(i + 1); if (e.key === "ArrowRight") go(i - 1); }}>
        <img src={photos[i]?.src} alt={photos[i]?.caption} />
        <p>{photos[i]?.caption}</p>
        <button onClick={() => go(i - 1)}>قبلی</button>
        <button onClick={() => go(i + 1)}>بعدی</button>
        <button onClick={() => dialog.current?.close()}>بستن</button>
      </dialog>
    </>
  );
}
