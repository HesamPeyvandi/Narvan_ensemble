import { notFound } from "next/navigation";
import { Gallery } from "@/components/Gallery";
import { VideoFrame } from "@/components/VideoFrame";
import { getMedia, getPerformances, imageUrl } from "@/lib/data";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageTitle } from "@/components/PageTitle";
import { faDate } from "@/lib/format";
import { siteUrl } from "@/lib/site";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = (await getPerformances()).find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.description || [`${p.title}؛ اجرای گروه موسیقی سنتی نارون`, [p.venue, p.city].filter(Boolean).join("، ")].filter(Boolean).join(" – "), openGraph: { title: p.title, images: [p.poster_path ? imageUrl(p.poster_path) : "/images/hero.webp"] } };
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = (await getPerformances()).find((x) => x.slug === slug);
  if (!p) notFound();
  const media = await getMedia(p.id);
  // داده‌ی ساختاریافته فقط برای اجراهای واقعی (نه نمونه) و فقط از اطلاعاتی که در صفحه دیده می‌شود
  const ld = p.id.startsWith("sample-") ? null : {
    "@context": "https://schema.org", "@type": "MusicEvent", name: p.title, startDate: p.performed_on, description: p.description || undefined,
    url: `${siteUrl}/performances/${p.slug}`, inLanguage: "fa", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: p.venue || p.city ? { "@type": "Place", name: p.venue || p.city, address: p.city || undefined } : undefined,
    image: p.poster_path ? imageUrl(p.poster_path) : undefined, performer: { "@type": "MusicGroup", name: "گروه موسیقی نارون", url: siteUrl },
  };
  return (
    <article className="wrap page perf">
      {ld && <JsonLd data={ld} />}
      <PageTitle compact>{p.title}</PageTitle>
      <p className="when">{[faDate(new Date(p.performed_on)), p.venue, p.city].filter(Boolean).join("، ")}</p>
      {media.filter((m) => m.kind === "video_link").map((m) => (
        <VideoFrame key={m.id} url={m.external_url} title={m.caption || p.title} />
      ))}
      <p className="lead">{p.description}</p>
      {p.extra && <p className="multiline">{p.extra}</p>}
      <Gallery
        photos={media.filter((m) => m.kind === "photo").map((m) => ({ id: m.id, src: imageUrl(m.storage_path!), caption: m.caption }))}
      />
      <p className="more"><Link className="insta" href="/performances">بازگشت به آرشیو</Link></p>
    </article>
  );
}
