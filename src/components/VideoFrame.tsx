import Link from "next/link";
import { preconnect } from "react-dom";
import { faDate } from "@/lib/format";
import { aparatHash } from "@/lib/aparat";

export function VideoFrame({ url, title, date, href }: { url: string | null; title: string; date?: string; href?: string }) {
  const hash = url ? aparatHash(url) : null;
  // اتصال زودهنگام به آپارات فقط وقتی ویدیو در صفحه هست (ظاهر و رفتار قاب تغییر نمی‌کند)
  if (hash) preconnect("https://www.aparat.com");
  if (url && !hash) return <p><a href={url} target="_blank" rel="noreferrer">تماشای ویدیو: {title}</a></p>;
  return (
    <figure className={href ? "vframe linked" : "vframe"}>
      {["tl", "tr", "bl", "br"].map((c) => <i key={c} className={`corner ${c}`} aria-hidden="true" />)}
      <div className="screen">
        {hash ? <iframe src={`https://www.aparat.com/video/video/embed/videohash/${hash}/vt/frame`} title={title} allow="fullscreen" allowFullScreen loading="lazy" />
          : <p>[ویدیوی اجرا از آپارات اینجا قرار می‌گیرد]</p>}
      </div>
      <figcaption>{href ? <Link href={href}><strong>{title}</strong></Link> : <strong>{title}</strong>}{date && <time dateTime={date}>{faDate(new Date(date))}</time>}</figcaption>
    </figure>
  );
}
