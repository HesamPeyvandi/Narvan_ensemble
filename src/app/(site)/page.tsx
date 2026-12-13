import { Spaced } from "@/components/Spaced";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <section className="wrap hero">
      <div>
        <h1><Spaced text={site.name} role="display" /></h1>
        <p className="slogan">
          {site.sloganLines.map((line) => <span key={line}>{line} </span>)}
        </p>
      </div>
      <div className="arch">
        <img src="/images/hero.webp" alt="اعضای گروه نارون در برابر سردر کاشی‌کاری" />
      </div>
    </section>
  );
}
