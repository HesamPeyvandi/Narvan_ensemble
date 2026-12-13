import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { defaultTypography, fontFaceCss, typographyVars } from "@/lib/fonts";
import { getSettings } from "@/lib/data";
import { site } from "@/lib/site";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: { default: `${site.name} | گروه موسیقی سنتی ایرانی`, template: `%s | ${site.name}` },
  description: site.slogan,
  openGraph: { locale: "fa_IR", type: "website", siteName: site.name },
};

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: ReactNode }) {
  const settings = await getSettings();
  const typography = { ...defaultTypography, ...settings.typography };
  return (
    <html lang="fa" dir="rtl" style={typographyVars(typography) as CSSProperties}>
      <body>
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss }} />
        {children}
      </body>
    </html>
  );
}
