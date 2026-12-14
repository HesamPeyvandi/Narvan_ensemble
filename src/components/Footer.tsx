import { Spaced } from "@/components/Spaced";
import { getSettings } from "@/lib/data";
import { instagram } from "@/lib/sample";
import { site } from "@/lib/site";

export async function Footer() {
  const s = await getSettings();
  const links = [
    s.email && [`mailto:${s.email}`, s.email], s.phone && [`tel:${s.phone}`, s.phone],
    [/^https:\/\//.test(s.instagram) ? s.instagram : instagram, "اینستاگرام"], /^https:\/\//.test(s.telegram) && [s.telegram, "تلگرام"],
  ].filter(Boolean) as string[][];
  return (
    <footer className="footer">
      <div className="wrap">
        <h2><Spaced text={s.title || site.name} /></h2>
        <p>{site.slogan}</p>
        <ul className="contacts">{links.map(([href, label]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
      </div>
    </footer>
  );
}
