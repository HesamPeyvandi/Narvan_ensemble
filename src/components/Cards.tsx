import { Reveal } from "./Reveal";
import Image from "next/image";
import Link from "next/link";
import { imageUrl, type Member, type Performance } from "@/lib/data";
import { faDate, memberPath } from "@/lib/format";

export function MemberList({ members, headingLevel = 3 }: { members: Member[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  if (!members.length) return <p className="empty">[معرفی اعضا به‌زودی اضافه می‌شود]</p>;
  return (
    <ul className="members">
      {members.map((m) => (
        <Reveal key={m.id} id={m.id}>
          <Link href={memberPath(m)}>
            <div className="arch">{m.photo_path ? <Image src={imageUrl(m.photo_path)} alt="" fill sizes="(max-width: 40rem) 50vw, 256px" quality={80} /> : <Image className="mark" src="/images/logo.webp" alt="" fill sizes="256px" />}</div>
            <H>{m.full_name}</H>
            <p>{m.instrument}</p>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

export function PerformanceList({ items, headingLevel = 3 }: { items: Performance[]; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  if (!items.length) return <p className="empty">[هنوز اجرایی ثبت نشده است]</p>;
  return (
    <ol className="shows">
      {items.map((p) => {
        const place = [p.venue, p.city].filter(Boolean).join("، ");
        const cat = p.performance_categories?.name;
        return (
          <Reveal key={p.id} id={p.id}>
            <Link href={`/performances/${p.slug}`} className="show">
              {["tl", "tr", "bl", "br"].map((c) => <i key={c} className={`corner ${c}`} aria-hidden="true" />)}
              <div className="meta">
                <time dateTime={p.performed_on}>{faDate(new Date(p.performed_on))}</time>
                {cat && <span className="tag">{cat}</span>}
              </div>
              <H><span>{p.title}</span></H>
              <span className="place">{place}</span>
              <span className="go">مشاهده‌ی اجرا</span>
            </Link>
          </Reveal>
        );
      })}
    </ol>
  );
}
