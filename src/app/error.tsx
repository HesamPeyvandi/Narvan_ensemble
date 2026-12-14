"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <main className="wrap page" role="alert">
      <h1>مشکلی پیش آمد</h1>
      <p>ارتباط با سرور برقرار نشد. کمی بعد دوباره امتحان کنید.</p>
      <button onClick={reset}>تلاش دوباره</button>
    </main>
  );
}
