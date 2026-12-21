import { NotFoundContent } from "@/components/NotFoundContent";

export const metadata = { title: "صفحه پیدا نشد", robots: { index: false } };

// وقتی notFound() داخل صفحه‌های سایت (عضو یا اجرای ناموجود) صدا زده می‌شود، layout سایت (هدر، main، فوتر) از قبل وجود دارد
export default function SiteNotFound() {
  return <div className="wrap page notfound"><NotFoundContent /></div>;
}
