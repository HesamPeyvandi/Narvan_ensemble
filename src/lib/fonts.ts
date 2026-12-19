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

// فونت‌های بالای صفحه (همان‌هایی که preload می‌شوند) با block می‌مانند تا متن هیچ‌وقت با فونت پیش‌فرض دیده نشود.
// وزن‌های غیرحیاتی (مثل ۳۰۰ و ۷۰۰) که preload نمی‌شوند با swap بارگذاری می‌شوند تا رندر را مسدود نکنند.
export function fontFaceCss(t: Typography) {
  const critical = new Set(criticalFonts(t).map((u) => u.split("?")[0]));
  return Object.values(fontRegistry)
    .flatMap((f) =>
      f.weights.map((w) => {
        const display = critical.has(`${f.dir}/${w}.woff2`) ? "block" : "swap";
        return `@font-face{font-family:"${f.family}";src:url(${f.dir}/${w}.woff2?v=${f.v}) format("woff2");font-weight:${f.weights.length === 1 ? "100 950" : w};font-display:${display}}`;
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
