import { faDate } from "@/lib/format";
import { aparatHash } from "@/lib/aparat";

export function VideoFrame({ url, title, date }: { url: string | null; title: string; date?: string }) {
  const hash = url ? aparatHash(url) : null;
  if (url && !hash) return <p><a href={url} target="_blank" rel="noreferrer">تماشای ویدیو: {title}</a></p>;
  return (
    <figure className="vframe">
      {["tl", "tr", "bl", "br"].map((c) => <i key={c} className={`corner ${c}`} aria-hidden="true" />)}
      <div className="screen">
        {hash ? <iframe src={`https://www.aparat.com/video/video/embed/videohash/${hash}/vt/frame`} title={title} allow="fullscreen" allowFullScreen loading="lazy" />
          : <p>[ویدیوی اجرا از آپارات اینجا قرار می‌گیرد]</p>}
      </div>
      <figcaption><strong>{title}</strong>{date && <time dateTime={date}>{faDate(new Date(date))}</time>}</figcaption>
    </figure>
  );
}
