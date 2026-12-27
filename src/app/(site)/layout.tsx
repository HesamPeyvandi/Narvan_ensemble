import type { ReactNode } from "react";
import { Analytics } from "@/components/Analytics";
import { Footer } from "@/components/Footer";
import { getSettings, imageUrl } from "@/lib/data";
import { Header } from "@/components/Header";

export const revalidate = 300;

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <a href="#content" className="skip">رفتن به محتوا</a>
      <Header logo={s.logo ? imageUrl(s.logo) : "/images/logo.webp"} />
      <main id="content">{children}</main>
      <Footer />
      <Analytics />
    </>
  );
}
