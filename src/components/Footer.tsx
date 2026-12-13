import { Spaced } from "@/components/Spaced";
import { site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <h2><Spaced text={site.name} /></h2>
        <p>{site.slogan}</p>
        <p>[راه‌های تماس و شبکه‌های اجتماعی: پس از دریافت اطلاعات واقعی]</p>
      </div>
    </footer>
  );
}
