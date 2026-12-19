import { Reveal } from "./Reveal";
import Image from "next/image";
import Link from "next/link";
import { imageUrl, type Member, type Performance } from "@/lib/data";
import { faDate } from "@/lib/format";

export function MemberList({ members, headingLevel = 3 }: { members: Member[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  if (!members.length) return <p className="empty">[معرفی اعضا به‌زودی اضافه می‌شود]</p>;
  return (
    <ul className="members">
      {members.map((m) => (
        <Reveal key={m.id} id={m.id}>
          <Link href={`/members/${m.id}`}>
            <div className="arch">{m.photo_path ? <Image src={imageUrl(m.photo_path)} alt="" fill sizes="(max-width: 40rem) 50vw, 256px" quality={80} /> : <Image className="mark" src="/images/logo.webp" alt="" fill sizes="256px" />}</div>
            <H>{m.full_name}</H>
            <p>{m.instrument}</p>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

export function PerformanceList({ items, featuredFirst = false, headingLevel = 3 }: { items: Performance[]; featuredFirst?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  if (!items.length) return <p className="empty">[هنوز اجرایی ثبت نشده است]</p>;
  return (
    <ol className={featuredFirst && items.length > 1 ? "shows feat" : "shows"}>
      {items.map((p, i) => {
        const place = [p.venue, p.city].filter(Boolean).join("، ");
        const cat = p.performance_categories?.name;
        return (
          <Reveal key={p.id} id={p.id}>
            <Link href={`/performances/${p.slug}`} className="show">
              {["tl", "tr", "bl", "br"].map((c) => <i key={c} className={`corner ${c}`} aria-hidden="true" />)}
              <div className="frame">
                {p.poster_path
                  ? <Image src={imageUrl(p.poster_path)} alt="" fill sizes="(max-width: 40rem) 8rem, (max-width: 64rem) 16rem, 19rem" quality={80} {...(i === 0 ? { preload: true, loading: "eager" as const, fetchPriority: "high" as const } : {})} />
                  : <Image className="mark" src="/images/logo.webp" alt="" fill sizes="256px" />}
              </div>
              <div className="info">
                {featuredFirst && i === 0 && items.length > 1 && <span className="badge">تازه‌ترین اجرا</span>}
                <time dateTime={p.performed_on}>{faDate(new Date(p.performed_on))}</time>
                <H>{p.title}</H>
                {place && <span className="place">{place}</span>}
                {cat && <span className="tag">{cat}</span>}
              </div>
            </Link>
          </Reveal>
        );
      })}
    </ol>
  );
}
