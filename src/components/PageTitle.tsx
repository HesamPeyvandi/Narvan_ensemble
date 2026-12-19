// عنوان وسط‌چین صفحه‌های داخلی با المان‌های سنتی (تاج بالا، جداکننده‌ی پایین) هم‌سبک عنوان بخش‌های صفحه‌ی اصلی
export function PageTitle({ children }: { children: string }) {
  return (
    <header className="page-head">
      <i className="orn crown" aria-hidden="true" />
      <h1>{children}</h1>
      <i className="orn line" aria-hidden="true" />
    </header>
  );
}
