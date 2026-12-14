import Link from "next/link";
import { imageUrl, type Member, type Performance } from "@/lib/data";
import { faDate } from "@/lib/format";

export function MemberList({ members }: { members: Member[] }) {
  if (!members.length) return <p className="empty">[معرفی اعضا به‌زودی اضافه می‌شود]</p>;
  return (
    <ul className="members">
      {members.map((m) => (
        <li key={m.id} className="reveal">
          <div className="arch">{m.photo_path ? <img src={imageUrl(m.photo_path)} alt={m.full_name} loading="lazy" /> : <span className="initial" aria-hidden="true">{m.full_name.slice(0, 1)}</span>}</div>
          <h3>{m.full_name}</h3>
          <p>{[m.instrument, m.role_title].filter(Boolean).join("، ")}</p>
          {m.bio && <p>{m.bio}</p>}
        </li>
      ))}
    </ul>
  );
}

export function PerformanceList({ items }: { items: Performance[] }) {
  if (!items.length) return <p className="empty">[هنوز اجرایی ثبت نشده است]</p>;
  return (
    <ol className="shows">
      {items.map((p) => (
        <li key={p.id} className="reveal">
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
