import { memberPath } from "@/lib/format";
import { Divider } from "@/components/Divider";
import { Upcoming } from "@/components/Upcoming";
import { VideoFrame } from "@/components/VideoFrame";
import { JsonLd } from "@/components/JsonLd";
import { instagram, jobTitle, samplePerformances, sampleText } from "@/lib/sample";
import { Typewriter } from "@/components/Typewriter";
import Link from "next/link";
import { Fragment } from "react";
import Image from "next/image";
import { MemberList } from "@/components/Cards";
import { getMembers, getSections, getSettings, getUpcoming, getVideos, imageUrl } from "@/lib/data";
import { site, siteUrl } from "@/lib/site";

const titles: Record<string, string> = { intro: "درباره‌ی نارون", members: "اعضای گروه", upcoming: "اجراهای پیشِ رو", performances: "اجراهای منتخب", sponsorship: "حمایت و همکاری", contact: "تماس با ما" };

export default async function Home() {
  const [sections, members, videos, upcoming, settings] = await Promise.all([getSections(), getMembers(), getVideos(), getUpcoming(), getSettings()]);
  const ig = /^https:\/\//.test(settings.instagram ?? "") ? settings.instagram : instagram;
  const intro = sections.find((s) => s.key === "intro")?.content.text || sampleText.intro;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MusicGroup", "@id": `${siteUrl}/#group`, name: "گروه موسیقی نارون", alternateName: ["نارون", "Narvan Ensemble"],
        description: settings.description || intro, url: siteUrl, image: `${siteUrl}/images/hero.webp`, genre: "موسیقی سنتی ایرانی", inLanguage: "fa", sameAs: [ig],
        member: members.map((m) => ({ "@type": "Person", name: m.full_name, jobTitle: jobTitle(m.instrument), url: `${siteUrl}${memberPath(m)}` })),
      },
      { "@type": "WebSite", "@id": `${siteUrl}/#site`, url: siteUrl, name: "گروه موسیقی نارون", inLanguage: "fa", publisher: { "@id": `${siteUrl}/#group` } },
      ...upcoming.map((e) => ({
        "@type": "MusicEvent", name: e.title, startDate: e.starts_at, description: e.description || undefined, url: /^https:\/\//.test(e.link ?? "") ? e.link : siteUrl,
        eventStatus: "https://schema.org/EventScheduled", eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        location: { "@type": "Place", name: e.venue || e.city || "نارون", address: e.city || undefined }, performer: { "@id": `${siteUrl}/#group` },
      })),
    ],
  };
  return [<JsonLd key="ld" data={graph} />, ...sections.map(({ key, content: c }, i) => {
    if (key === "hero") {
      const slogan = c.slogan || site.slogan;
      const heroSrc = c.image ? imageUrl(c.image) : "/images/hero.webp";
      return (
        <section key={key} className="wrap hero">
          <div>
            <h1>{c.title || site.name}</h1>
            <Typewriter text={slogan} />
            {c.supporting && <p>{c.supporting}</p>}
          </div>
          <div className="arch">
            <Image src={heroSrc} alt="اعضای گروه نارون" fill preload loading="eager" fetchPriority="high" sizes="(max-width: 52rem) calc(100vw - 2.5rem), 480px" quality={80} style={{ objectPosition: c.position }} />
            {/^https:\/\//.test(c.video ?? "") && <video src={c.video} autoPlay muted loop playsInline aria-hidden="true" />}
          </div>
        </section>
      );
    }
    if (key === "upcoming" && !upcoming.length) return null;
    return (
      <Fragment key={key}>
      {i > 0 && <Divider />}
      <section id={key} className={`wrap block block-${key}`}>
        <h2>{c.title || titles[key] || key}</h2>
        {key === "members" ? (
          <><MemberList members={members.filter((m) => m.is_featured)} /><p className="more"><Link className="insta" href="/members">همه‌ی اعضا</Link></p></>
        ) : key === "upcoming" ? (
          <Upcoming events={upcoming} />
        ) : key === "performances" ? (
          <>
          <div className="videos">
            {(videos.length ? videos : [null]).map((v) => (
              <VideoFrame key={v?.id ?? "sample"} url={v?.external_url ?? null}
                href={v ? (v.performances?.slug ? `/performances/${v.performances.slug}` : undefined) : `/performances/${samplePerformances[0].slug}`}
                title={v?.performances?.title ?? v?.caption ?? samplePerformances[0].title}
                date={v?.performances?.performed_on ?? (v ? undefined : samplePerformances[0].performed_on)} />
            ))}
          </div>
          <p className="more"><Link className="insta" href="/performances">اجراهای بیشتر</Link></p>
          </>
        ) : (
          <div className={key === "intro" ? "" : "ornate"}>
            <p className="lead">{c.text || sampleText[key]}</p>
            {key === "contact" && <a className="insta" href={instagram} target="_blank" rel="noreferrer">اینستاگرام <bdi dir="ltr">@narvan.ensemble</bdi></a>}
          </div>
        )}
      </section>
      </Fragment>
    );
  })];
}
