import type { ReactNode } from "react";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <a href="#content" className="skip">رفتن به محتوا</a>
      <Header />
      <main id="content">{children}</main>
      <Footer />
    </>
  );
}
