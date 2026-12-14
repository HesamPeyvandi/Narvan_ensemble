import type { ReactNode } from "react";
import { Divider } from "@/components/Divider";
import { Footer } from "@/components/Footer";
import { getSettings, imageUrl } from "@/lib/data";
import { Header } from "@/components/Header";

export default async function SiteLayout({ children }: { children: ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <a href="#content" className="skip">رفتن به محتوا</a>
      <Header logo={s.logo ? imageUrl(s.logo) : "/images/logo.png"} />
      <main id="content">{children}</main>
      <Divider />
      <Footer />
    </>
  );
}
