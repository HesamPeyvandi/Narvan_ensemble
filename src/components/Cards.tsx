import { Reveal } from "./Reveal";
import Link from "next/link";
import { imageUrl, type Member, type Performance } from "@/lib/data";
import { faDate } from "@/lib/format";

export function MemberList({ members }: { members: Member[] }) {
  if (!members.length) return <p className="empty">[معرفی اعضا به‌زودی اضافه می‌شود]</p>;
  return (
    <ul className="members">
      {members.map((m) => (
        <Reveal key={m.id} id={m.id}>
          <Link href={`/members/${m.id}`}>
            <div className="arch">{m.photo_path ? <img src={imageUrl(m.photo_path)} alt="" loading="lazy" /> : <img className="mark" src="/images/logo.png" alt="" />}</div>
            <h3>{m.full_name}</h3>
            <p>{m.instrument}</p>
          </Link>
        </Reveal>
      ))}
    </ul>
  );
}

export function PerformanceList({ items }: { items: Performance[] }) {
  if (!items.length) return <p className="empty">[هنوز اجرایی ثبت نشده است]</p>;
  return (
    <ol className="shows">
      {items.map((p) => (
        <li key={p.id}>
          <Link href={`/performances/${p.slug}`}>
            <time dateTime={p.performed_on}>{faDate(new Date(p.performed_on))}</time>
            <h3>{p.title}</h3>
            <span>{[p.venue, p.city].filter(Boolean).join("، ")}</span>
            {p.poster_path && <img src={imageUrl(p.poster_path)} alt="" loading="lazy" />}
          </Link>
        </li>
      ))}
    </ol>
  );
}
