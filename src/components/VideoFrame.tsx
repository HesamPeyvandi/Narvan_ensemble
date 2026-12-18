"use client";
import Image from "next/image";
import { useState } from "react";
import { aparatHash } from "@/lib/aparat";
import { faDate } from "@/lib/format";

// تا کاربر روی پخش نزند، هیچ اسکریپت یا iframe آپارات بارگذاری نمی‌شود
export function VideoFrame({ url, title, date, poster }: { url: string | null; title: string; date?: string; poster?: string }) {
  const [playing, setPlaying] = useState(false);
  const hash = url ? aparatHash(url) : null;
  if (url && !hash) return <p><a href={url} target="_blank" rel="noreferrer">تماشای ویدیو: {title}</a></p>;
  return (
    <figure className="vframe">
      {["tl", "tr", "bl", "br"].map((c) => <i key={c} className={`corner ${c}`} aria-hidden="true" />)}
      <div className="screen">
        {!hash ? <p>[ویدیوی اجرا از آپارات اینجا قرار می‌گیرد]</p>
          : playing ? <iframe src={`https://www.aparat.com/video/video/embed/videohash/${hash}/vt/frame`} title={title} allow="autoplay; fullscreen" allowFullScreen />
          : (
            <button type="button" className="play" onClick={() => setPlaying(true)} aria-label={`پخش ویدیو: ${title}`}>
              {poster && <Image className="poster" src={poster} alt="" fill sizes="(max-width: 52rem) 90vw, 760px" quality={80} style={{ objectFit: "cover" }} />}
              <span className="btn-circle"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" /></svg></span>
            </button>
          )}
      </div>
      <figcaption><strong>{title}</strong>{date && <time dateTime={date}>{faDate(new Date(date))}</time>}</figcaption>
    </figure>
  );
}
