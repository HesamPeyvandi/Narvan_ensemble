import { Reveal } from "./Reveal";
import Image from "next/image";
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
            <div className="arch">{m.photo_path ? <Image src={imageUrl(m.photo_path)} alt="" fill sizes="(max-width: 40rem) 50vw, 256px" quality={80} /> : <Image className="mark" src="/images/logo.webp" alt="" fill sizes="256px" />}</div>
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
            {p.poster_path && <Image src={imageUrl(p.poster_path)} alt="" width={224} height={300} sizes="112px" quality={80} style={{ height: "auto" }} />}
          </Link>
        </li>
      ))}
    </ol>
  );
}
