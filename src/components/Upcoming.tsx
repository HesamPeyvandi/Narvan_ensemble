import { Countdown } from "@/components/Countdown";
import type { Upcoming as Event } from "@/lib/data";
import { faDate } from "@/lib/format";

const time = (d: Date) => new Intl.DateTimeFormat("fa-IR", { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: "Asia/Tehran" }).format(d);

export function Upcoming({ events }: { events: Event[] }) {
  const [next, ...rest] = events;
  const when = (e: Event) => `${faDate(new Date(e.starts_at))}، ساعت ${time(new Date(e.starts_at))}`;
  return (
    <>
      <div className="next">
        <h3>{next.title}</h3>
        <p>{[when(next), next.venue, next.city].filter(Boolean).join("، ")}</p>
        <Countdown target={next.starts_at} />
        {next.description && <p className="multiline">{next.description}</p>}
        {next.link && /^https:\/\//.test(next.link) && <a className="insta" href={next.link} target="_blank" rel="noreferrer">اطلاعات بیشتر<span className="sr"> درباره‌ی {next.title}</span></a>}
      </div>
      {rest.length > 0 && (
        <ul className="more">{rest.map((e) => <li key={e.id}><strong>{e.title}</strong><span>{when(e)}</span></li>)}</ul>
      )}
    </>
  );
}
