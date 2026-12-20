export const faNumber = (n: number) => new Intl.NumberFormat("fa-IR", { useGrouping: false }).format(n);
export const faDate = (d: Date) =>
  new Intl.DateTimeFormat("fa-IR", { dateStyle: "long", timeZone: "Asia/Tehran" }).format(d);

// آدرس صفحه‌ی عضو: اگر نشانی انگلیسی (slug) ثبت شده باشد از آن، وگرنه از شناسه
export const memberPath = (m: { id: string; slug?: string | null }) => `/members/${m.slug || m.id}`;
