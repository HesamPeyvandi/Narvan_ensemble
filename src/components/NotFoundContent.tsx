import Link from "next/link";

// محتوای مشترک صفحه‌ی ۴۰۴ (هم برای آدرس‌های ناشناخته، هم برای notFound() داخل صفحه‌های سایت)
export function NotFoundContent() {
  return (
    <>
      <i className="orn crown" aria-hidden="true" />
      <p className="code" aria-hidden="true">۴۰۴</p>
      <h1>صفحه پیدا نشد</h1>
      <p className="lead">صفحه‌ای که دنبالش بودید وجود ندارد یا جابه‌جا شده است.</p>
      <i className="orn line" aria-hidden="true" />
      <nav className="more" aria-label="مسیرهای پیشنهادی">
        <Link className="insta" href="/">بازگشت به خانه</Link>
        <Link className="insta" href="/members">اعضا</Link>
        <Link className="insta" href="/performances">اجراها</Link>
      </nav>
    </>
  );
}
