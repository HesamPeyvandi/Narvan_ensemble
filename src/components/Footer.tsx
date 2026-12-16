import { getSettings } from "@/lib/data";

const year = () => new Intl.DateTimeFormat("fa-IR-u-ca-persian", { year: "numeric", timeZone: "Asia/Tehran" }).format(new Date());

// شماره‌ی ایرانی (با ارقام فارسی یا لاتین) را به قالب بین‌المللی برای tel: تبدیل می‌کند
function telHref(raw: string) {
  const d = raw.replace(/[۰-۹]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c))).replace(/\D/g, "");
  if (d.length < 10) return null;
  return `tel:+${d.startsWith("98") ? d : d.replace(/^0+/, "98")}`;
}

export async function Footer() {
  const href = telHref(String((await getSettings()).devPhone ?? ""));
  return (
    <footer className="footer">
      <div className="wrap">
        <p>کپی‌رایت © {year()} گروه موسیقی نارون؛ تمامی حقوق محفوظ است.</p>
        <p>طراحی و توسعه توسط {href ? <a href={href}>حسام پیوندی</a> : "حسام پیوندی"}</p>
      </div>
    </footer>
  );
}
