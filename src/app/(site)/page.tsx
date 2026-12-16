import { Divider } from "@/components/Divider";
import { Upcoming } from "@/components/Upcoming";
import { VideoFrame } from "@/components/VideoFrame";
import { instagram, sampleText } from "@/lib/sample";
import { Typewriter } from "@/components/Typewriter";
import Link from "next/link";
import { Fragment } from "react";
import { preload } from "react-dom";
import { MemberList, PerformanceList } from "@/components/Cards";
import { getMembers, getPerformances, getSections, getUpcoming, getVideos, imageUrl } from "@/lib/data";
import { site } from "@/lib/site";

const titles: Record<string, string> = { intro: "درباره‌ی نارون", members: "اعضای گروه", upcoming: "اجراهای پیشِ رو", performances: "اجراهای منتخب", sponsorship: "حمایت و همکاری", contact: "تماس با ما" };

export default async function Home() {
  const [sections, members, shows, videos, upcoming] = await Promise.all([getSections(), getMembers(), getPerformances(), getVideos(), getUpcoming()]);
  return sections.map(({ key, content: c }, i) => {
    if (key === "hero") {
      const slogan = c.slogan || site.slogan;
      const heroSrc = c.image ? imageUrl(c.image) : "/images/hero.webp";
      preload(heroSrc, { as: "image", fetchPriority: "high" });
      return (
        <section key={key} className="wrap hero">
          <div>
            <h1>{c.title || site.name}</h1>
            <Typewriter text={slogan} />
            {c.supporting && <p>{c.supporting}</p>}
          </div>
          <div className="arch">
            <img src={heroSrc} fetchPriority="high" style={{ objectPosition: c.position }} alt="اعضای گروه نارون" />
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
          <><MemberList members={members.filter((m) => m.is_featured)} /></>
        ) : key === "upcoming" ? (
          <Upcoming events={upcoming} />
        ) : key === "performances" ? (
          <><PerformanceList items={shows.filter((s) => s.is_featured)} />
          <div className="videos">
            {(videos.length ? videos : [null]).map((v) => <VideoFrame key={v?.id ?? "sample"} url={v?.external_url ?? null} title={v?.performances?.title ? (v.caption ? `${v.performances.title} — ${v.caption}` : v.performances.title) : v?.caption || "گزیده‌ی اجرا"} />)}
          </div><Link href="/performances">آرشیو اجراها</Link></>
        ) : (
          <div className={key === "intro" ? "" : "ornate"}>
            <p className="lead">{c.text || sampleText[key]}</p>
            {key === "contact" && <a className="insta" href={instagram} target="_blank" rel="noreferrer">اینستاگرام <bdi dir="ltr">@narvan.ensemble</bdi></a>}
          </div>
        )}
      </section>
      </Fragment>
    );
  });
}
