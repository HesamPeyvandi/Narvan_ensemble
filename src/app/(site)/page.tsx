import { Divider } from "@/components/Divider";
import Link from "next/link";
import { Fragment } from "react";
import { MemberList, PerformanceList } from "@/components/Cards";
import { Spaced } from "@/components/Spaced";
import { getMembers, getPerformances, getSections, imageUrl } from "@/lib/data";
import { site } from "@/lib/site";

const titles: Record<string, string> = { intro: "درباره‌ی نارون", members: "اعضای گروه", performances: "اجراهای منتخب", sponsorship: "حمایت و همکاری", contact: "تماس با ما" };

export default async function Home() {
  const [sections, members, shows] = await Promise.all([getSections(), getMembers(), getPerformances()]);
  return sections.map(({ key, content: c }, i) => {
    if (key === "hero") {
      const slogan = c.slogan || site.slogan;
      return (
        <section key={key} className="wrap hero">
          <div>
            <h1><Spaced text={c.title || site.name} role="display" /></h1>
            <p className="slogan">{slogan.split(/(?<=[،؛])\s*/).map((l) => <span key={l}>{l} </span>)}</p>
            {c.supporting && <p>{c.supporting}</p>}
          </div>
          <div className="arch">
            <img src={c.image ? imageUrl(c.image) : "/images/hero.webp"} style={{ objectPosition: c.position }} alt="اعضای گروه نارون" />
            {/^https:\/\//.test(c.video ?? "") && <video src={c.video} autoPlay muted loop playsInline aria-hidden="true" />}
          </div>
        </section>
      );
    }
    return (
      <Fragment key={key}>
      {i > 0 && <Divider />}
      <section id={key} className={`wrap block block-${key}`}>
        <h2><Spaced text={c.title || titles[key] || key} /></h2>
        {key === "members" ? (
          <><MemberList members={members.filter((m) => m.is_featured)} /><Link href="/members">همه‌ی اعضا</Link></>
        ) : key === "performances" ? (
          <><PerformanceList items={shows.filter((s) => s.is_featured)} /><Link href="/performances">آرشیو اجراها</Link></>
        ) : (
          <p className="lead">{c.text || "[متن این بخش بعداً اضافه می‌شود]"}</p>
        )}
      </section>
      </Fragment>
    );
  });
}
