import Link from "next/link";
import { notFound } from "next/navigation";
import { getMembers, imageUrl } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };
const find = async (p: Props["params"]) => {
  const { id } = await p;
  return (await getMembers()).find((m) => m.id === id);
};

export async function generateMetadata({ params }: Props) {
  const m = await find(params);
  return m ? { title: m.full_name, description: `${m.instrument} در گروه نارون` } : {};
}

export default async function Page({ params }: Props) {
  const m = await find(params);
  if (!m) notFound();
  return (
    <article className="wrap profile">
      <div className="portrait">
        {["tl", "tr", "bl", "br"].map((c) => <i key={c} className={`corner ${c}`} aria-hidden="true" />)}
        <div className="arch">{m.photo_path ? <img src={imageUrl(m.photo_path)} alt={m.full_name} /> : <img className="mark" src="/images/logo.png" alt="" />}</div>
      </div>
      <div className="about">
        <i className="orn crown" aria-hidden="true" />
        <h1>{m.full_name}</h1>
        <p className="instrument">{[m.instrument, m.role_title].filter(Boolean).join("، ")}</p>
        <i className="orn line" aria-hidden="true" />
        <p className="lead">{m.bio || "[بیوگرافی به‌زودی اضافه می‌شود]"}</p>
        {m.extra && <p>{m.extra}</p>}
        <i className="orn lotus" aria-hidden="true" />
        <Link className="insta" href="/members">همه‌ی اعضا</Link>
      </div>
    </article>
  );
}
