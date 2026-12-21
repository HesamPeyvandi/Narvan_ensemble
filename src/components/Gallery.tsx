"use client";
import Image from "next/image";
import { useRef, useState } from "react";

export function Gallery({ photos }: { photos: { id: string; src: string; caption: string }[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const start = useRef(0);
  const go = (n: number) => setI((n + photos.length) % photos.length);
  if (!photos.length) return null;
  return (
    <>
      <div className="gallery" style={{ "--n": Math.min(photos.length, 3) } as React.CSSProperties}>
        {photos.map((p, n) => (
          <button key={p.id} onClick={() => { setI(n); dialog.current?.showModal(); }} aria-label={p.caption || "بزرگ‌نمایی عکس"}>
            <Image src={p.src} alt={p.caption} width={600} height={450} sizes="(max-width: 31.5rem) calc(100vw - 2.5rem), (max-width: 46.5rem) calc((100vw - 3.5rem) / 2), calc((min(100vw - 2.5rem, 76rem) - 2rem) / 3)" quality={80} style={{ width: "100%", height: "auto" }} />
          </button>
        ))}
      </div>
      <dialog ref={dialog} onPointerDown={(e) => (start.current = e.clientX)} onPointerUp={(e) => { const dx = e.clientX - start.current; if (Math.abs(dx) > 60) go(i + (dx > 0 ? 1 : -1)); }} onKeyDown={(e) => { if (e.key === "ArrowLeft") go(i + 1); if (e.key === "ArrowRight") go(i - 1); }}>
        <Image src={photos[i].src} alt={photos[i].caption} width={1600} height={1200} sizes="92vw" quality={90} style={{ width: "auto", height: "auto", maxWidth: "100%" }} />
        <p>{photos[i]?.caption}</p>
        <button onClick={() => go(i - 1)}>قبلی</button>
        <button onClick={() => go(i + 1)}>بعدی</button>
        <button onClick={() => dialog.current?.close()}>بستن</button>
      </dialog>
    </>
  );
}
