import { Submit } from "@/components/admin/Controls";
import { login } from "@/lib/admin/actions";
import "@/styles/admin.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "ورود مدیر", robots: { index: false } };

export default async function Login({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  return (
    <main className="login">
      <form className="card" action={login}>
        <img src="/images/logo.png" alt="" />
        <h1>ورود مدیر</h1>
        {(await searchParams).error === "locked" ? <p className="alert" role="alert">تلاش‌های ناموفق زیاد بود. ۱۵ دقیقه بعد دوباره امتحان کنید.</p>
          : (await searchParams).error && <p className="alert" role="alert">ورود ناموفق بود یا این حساب دسترسی مدیر ندارد.</p>}
        <label className="field">ایمیل<input name="email" type="email" required dir="ltr" /></label>
        <label className="field">رمز<input name="password" type="password" required dir="ltr" /></label>
        <Submit>ورود</Submit>
      </form>
    </main>
  );
}
