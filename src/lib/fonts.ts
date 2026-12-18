// رجیستری مرکزی فونت‌ها: برای فونت جدید، فایل‌ها را در public/fonts بگذار و اینجا ثبت کن.
export const fontRegistry = {
  // با عوض کردن فایل یک فونت، عدد v را یکی زیاد کنید تا مرورگرها نسخه‌ی تازه را بگیرند
  ray: { family: "Ray", dir: "/fonts/ray", v: 1, weights: [300, 400, 500, 700, 800, 900, 950] },
  hasti: { family: "Hasti", dir: "/fonts/hasti", v: 2, weights: [900] },
} as const;

export type FontId = keyof typeof fontRegistry;
export type FontRole = "heading" | "body" | "display";
export type Typography = Record<FontRole, { font: FontId; weight: number }>;

// در فاز ۲ این مقادیر از دیتابیس خوانده می‌شوند.
export const defaultTypography: Typography = {
  heading: { font: "ray", weight: 800 },
  body: { font: "ray", weight: 400 },
  display: { font: "hasti", weight: 900 },
};

// فونت‌های بالای صفحه (که از قبل لود می‌شوند) block؛ بقیه‌ی وزن‌ها swap تا بارگذاری‌شان مانع نمایش نشود
export function fontFaceCss(t: Typography) {
  const critical = new Set(criticalFonts(t));
  return Object.values(fontRegistry)
    .flatMap((f) =>
      f.weights.map((w) => {
        const url = `${f.dir}/${w}.woff2?v=${f.v}`;
        return `@font-face{font-family:"${f.family}";src:url(${url}) format("woff2");font-weight:${f.weights.length === 1 ? "100 950" : w};font-display:${critical.has(url) ? "block" : "swap"}}`;
      }),
    )
    .join("");
}

export function typographyVars(t: Typography): Record<string, string> {
  return Object.fromEntries(
    (Object.keys(t) as FontRole[]).flatMap((role) => [
      [`--font-${role}`, `"${fontRegistry[t[role].font].family}", "Ray", Tahoma, sans-serif`],
      [`--weight-${role}`, String(t[role].weight)],
    ]),
  );
}

// فایل فونت‌های بالای صفحه که باید قبل از هر چیز دانلود شوند
export function criticalFonts(t: Typography) {
  const urls = (["display", "heading", "body"] as const).map((r) => `${fontRegistry[t[r].font].dir}/${t[r].weight}.woff2?v=${fontRegistry[t[r].font].v}`);
  return [...new Set(urls)];
}
