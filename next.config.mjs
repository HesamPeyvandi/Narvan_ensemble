const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL) : null;
const long = "public, max-age=2592000, stale-while-revalidate=604800";
const dev = process.env.NODE_ENV !== "production";
const db = supabase ? supabase.origin : "";
const report = "report-uri /api/csp-report";

// ۱) سیاستی که همین حالا اعمال می‌شود: اسکریپت فقط از خود سایت.
// صفحه‌ها ISR/استاتیک‌اند و اسکریپت‌های inline نکست (hydration) در هر بازسازی تغییر می‌کنند، پس nonce/hash ممکن نیست
// (nonce یعنی رندر پویا و از دست رفتن کش). به همین دلیل 'unsafe-inline' لازم است؛ اسکریپت خارجی و eval همچنان بسته‌اند.
const enforced = [
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "frame-src https://www.aparat.com",
].join("; ");

// ۲) سیاست کامل و سخت‌گیرانه‌تر، فقط در حالت گزارش (Report-Only) تا بدون خطر روی سایت زنده (به‌خصوص پنل مدیریت) سنجیده شود.
// Trusted Types عمداً اینجا نیست: Turbopack برای بارگذاری chunkها script.src را با رشته‌ی ساده مقدار می‌دهد، پس اجبارش سایت را می‌شکند
// و گزارش‌دادنش هم در کروم «Issue» می‌سازد و امتیاز Best Practices را کم می‌کند.
const reportOnly = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${db}`.trim(),
  "font-src 'self'",
  "media-src 'self' https:",
  `connect-src 'self' ${db}`.trim(),
  "frame-src https://www.aparat.com",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  report,
].join("; ");

// هدرهای سبک روی همه‌ی پاسخ‌ها
const security = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];
// سیاست‌های سنگین‌تر فقط برای صفحه‌ها (نه فونت، تصویر و chunkهای استاتیک) تا بایت اضافه‌ی هدر در هر درخواست نداشته باشیم
const pageSecurity = [
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy", value: enforced },
  { key: "Content-Security-Policy-Report-Only", value: reportOnly },
];

export default {
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  turbopack: { resolveAlias: { "../build/polyfills/polyfill-module": "./src/lib/polyfill-lite.js", "next/dist/build/polyfills/polyfill-module": "./src/lib/polyfill-lite.js" } },
  outputFileTracingIncludes: { "/**": ["./src/styles/globals.css"] },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 560, 660, 750, 828, 960, 1080, 1280, 1600],
    qualities: [80, 90],
    minimumCacheTTL: 2592000,
    remotePatterns: supabase ? [{ protocol: "https", hostname: supabase.hostname, pathname: "/storage/v1/object/public/media/**" }] : [],
  },
  headers: async () => [
    { source: "/:path*", headers: security },
    { source: "/((?!_next/static|_next/image|fonts/|images/).*)", headers: pageSecurity },
    { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: long }] },
    { source: "/images/:path*", headers: [{ key: "Cache-Control", value: long }] },
  ],
};
