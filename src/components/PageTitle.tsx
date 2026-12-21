// عنوان وسط‌چین صفحه‌های داخلی با المان‌های سنتی (تاج بالا، جداکننده‌ی پایین) هم‌سبک عنوان بخش‌های صفحه‌ی اصلی
export function PageTitle({ children, compact = false }: { children: string; compact?: boolean }) {
  return (
    <header className={compact ? "page-head compact" : "page-head"}>
      <i className="orn crown" aria-hidden="true" />
      <h1>{children}</h1>
      <i className="orn line" aria-hidden="true" />
    </header>
  );
}
