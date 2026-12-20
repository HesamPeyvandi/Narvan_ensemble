import Image from "next/image";
import Link from "next/link";
import { notFound, permanentRedirect } from "next/navigation";
import { JsonLd } from "@/components/JsonLd";
import { getMembers, imageUrl } from "@/lib/data";
import { memberPath } from "@/lib/format";
import { jobTitle } from "@/lib/sample";
import { siteUrl } from "@/lib/site";

type Props = { params: Promise<{ id: string }> };
const find = async (p: Props["params"]) => {
  const { id: key } = await p;
  const all = await getMembers();
  // آدرس تمیز (slug) در اولویت است؛ آدرس‌های قدیمی با شناسه هم هنوز کار می‌کنند
  return all.find((m) => m.slug === key) ?? all.find((m) => m.id === key);
};

export async function generateMetadata({ params }: Props) {
  const m = await find(params);
  return m ? { title: m.full_name, description: m.instrument ? `${m.instrument} در گروه نارون` : `${m.full_name}، عضو گروه موسیقی سنتی نارون` } : {};
}

export default async function Page({ params }: Props) {
  const m = await find(params);
  if (!m) notFound();
  const { id: key } = await params;
  if (m.slug && key !== m.slug) permanentRedirect(memberPath(m)); // آدرس قدیمی (شناسه) → نشانی تمیز، با ریدایرکت دائمی برای حفظ سئو
  const ld = {
    "@context": "https://schema.org", "@type": "Person", name: m.full_name, jobTitle: jobTitle(m.instrument), description: m.bio || undefined,
    image: m.photo_path ? imageUrl(m.photo_path) : undefined, url: `${siteUrl}${memberPath(m)}`, inLanguage: "fa",
    memberOf: { "@type": "MusicGroup", name: "گروه موسیقی نارون", url: siteUrl },
  };
  return (
    <article className="wrap profile">
      <JsonLd data={ld} />
      <div className="portrait">
        {["tl", "tr"].map((c) => <i key={c} className={`corner ${c}`} aria-hidden="true" />)}
        <div className="arch">{m.photo_path ? <Image src={imageUrl(m.photo_path)} alt={m.full_name} fill preload loading="eager" fetchPriority="high" sizes="(max-width: 52rem) 22rem, 24rem" quality={90} /> : <Image className="mark" src="/images/logo.webp" alt="" fill sizes="24rem" />}</div>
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
