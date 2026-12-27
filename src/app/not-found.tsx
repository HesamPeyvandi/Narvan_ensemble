import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { NotFoundContent } from "@/components/NotFoundContent";
import { getSettings, imageUrl } from "@/lib/data";

export const metadata = { title: "صفحه پیدا نشد", robots: { index: false } };

// آدرس‌های ناشناخته خارج از layout سایت رندر می‌شوند، پس هدر و فوتر را خودش دارد تا کاربر به بن‌بست نرسد
export default async function NotFound() {
  const s = await getSettings();
  return (
    <>
      <a href="#content" className="skip">رفتن به محتوا</a>
      <Header logo={s.logo ? imageUrl(s.logo) : "/images/logo.webp"} />
      <main id="content" className="wrap page notfound">
        <NotFoundContent />
      </main>
      <Footer />
      <Analytics />
    </>
  );
}
