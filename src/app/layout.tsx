import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { defaultTypography, fontFaceCss, typographyVars } from "@/lib/fonts";
import { site } from "@/lib/site";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: { default: `${site.name} | گروه موسیقی سنتی ایرانی`, template: `%s | ${site.name}` },
  description: site.slogan,
  openGraph: { locale: "fa_IR", type: "website", siteName: site.name },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl" style={typographyVars(defaultTypography) as CSSProperties}>
      <body>
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss }} />
        {children}
      </body>
    </html>
  );
}
