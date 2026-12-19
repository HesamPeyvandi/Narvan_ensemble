import type { Metadata } from "next";
import type { CSSProperties, ReactNode } from "react";
import { criticalFonts, defaultTypography, fontFaceCss, typographyVars } from "@/lib/fonts";
import { getSettings } from "@/lib/data";
import { site, siteUrl } from "@/lib/site";
import { readFileSync } from "node:fs";
import { join } from "node:path";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  const name = s.title || site.name;
  return {
    metadataBase: new URL(siteUrl),
    alternates: { canonical: "./" },
    title: { default: `${name} | گروه موسیقی سنتی ایرانی`, template: `%s | ${name}` },
    description: s.description || site.slogan,
    // آیکون‌های مربعی (۴۸/۹۶/۱۹۲ پیکسل، مضرب ۴۸ برای گوگل). لوگوی اصلی ۲۷۵×۶۰۰ است و در تب به مربع فشرده می‌شد.
    icons: {
      icon: [
        { url: "/favicon.ico?v=2", sizes: "16x16 32x32 48x48" },
        { url: "/images/icons/icon-48.png?v=2", sizes: "48x48", type: "image/png" },
        { url: "/images/icons/icon-96.png?v=2", sizes: "96x96", type: "image/png" },
        { url: "/images/icons/icon-192.png?v=2", sizes: "192x192", type: "image/png" },
      ],
      apple: { url: "/images/icons/apple-touch-icon.png?v=2", sizes: "180x180" },
    },
    openGraph: { locale: "fa_IR", type: "website", siteName: name, images: ["/images/hero.webp"] },
  };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const settings = await getSettings();
  const typography = structuredClone(defaultTypography);
  for (const role of ["heading", "body", "display"] as const) {
    const w = Number(settings[`${role}Weight`]);
    if (w >= 300 && w <= 950) typography[role].weight = w;
  }
  return (
    <html lang="fa" dir="rtl" style={typographyVars(typography) as CSSProperties}>
      <head>
        {criticalFonts(typography).map((href) => <link key={href} rel="preload" as="font" type="font/woff2" crossOrigin="anonymous" href={href} />)}
      </head>
      <body>
        <style dangerouslySetInnerHTML={{ __html: fontFaceCss(typography) + readFileSync(join(process.cwd(), "src/styles/globals.css"), "utf8") }} />
        {children}
      </body>
    </html>
  );
}
