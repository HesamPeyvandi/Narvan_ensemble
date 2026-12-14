import Link from "next/link";
import { Submit } from "@/components/admin/Controls";
import { importMembers } from "@/lib/admin/actions";
import { Icon } from "@/components/admin/Icon";
import { requireAdmin } from "@/lib/admin/auth";
import { faNumber } from "@/lib/format";

export default async function Dashboard() {
  const db = await requireAdmin();
  const cards = await Promise.all([["members", "عضو", "members"], ["performances", "اجرا", "performances"], ["media_items", "رسانه", "performances"]].map(async ([t, label, key]) => {
    const { data } = await db.from(t).select("id");
    return { label, key, n: data?.length ?? 0 };
  }));
  return (
    <>
      <div className="head"><h1>خوش آمدید</h1></div>
      <div className="stats">
        {cards.map((c) => <Link className="card" key={c.label} href={`/admin/${c.key}`}><Icon name={c.key} /><strong>{faNumber(c.n)}</strong>{c.label}</Link>)}
      </div>
      <div className="card">
        <h2>دسترسی سریع</h2>
        <div className="row">
          <Link className="btn" href="/admin/performances/new">ثبت اجرای جدید</Link>
          <Link className="btn" href="/admin/members/new">افزودن عضو</Link>
          <Link className="ghost" href="/admin/home">ویرایش صفحه‌ی اصلی</Link>
          <Link className="ghost" href="/admin/settings/true">تنظیمات سایت</Link>
        </div>
      </div>
      <form className="card" action={importMembers}>
        <h2>اعضای گروه</h2>
        <p>نوازنده‌هایی که هنوز ثبت نشده‌اند با یک کلیک اضافه می‌شوند.</p>
        <Submit>افزودن هفت عضو گروه</Submit>
      </form>
    </>
  );
}
