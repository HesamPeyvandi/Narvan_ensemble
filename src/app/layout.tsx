import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { defaultTypography, fontFaceCss, typographyVars } from "@/lib/fonts";
import { getSettings, imageUrl } from "@/lib/data";
import { site, siteUrl } from "@/lib/site";
import "@/styles/globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const name = s.title || site.name;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: `${name} | گروه موسیقی سنتی ایرانی`, template: `%s | ${name}` },
    description: s.description || site.slogan,
    icons: { icon: s.favicon ? imageUrl(s.favicon) : "/images/logo.png" },
    openGraph: { locale: "fa_IR", type: "website", siteName: name, images: ["/images/hero.webp"] },
  };
}

export const dynamic = "force-dynamic";

export default async function RootLayout({ children }: { children: ReactNode }) {
  const settings = await getSettings();
  const typography = structuredClone(defaultTypography);
  for (const role of ["heading", "body", "display"] as const) {
    const w = Number(settings[`${role}Weight`]);
    if (w >= 300 && w <= 950) typography[role].weight = w;
  }
  return (
    <html lang="fa" dir="rtl" style={typographyVars(typography) as CSSProperties}>
      <body>
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss }} />
        {children}
      </body>
    </html>
  );
}
