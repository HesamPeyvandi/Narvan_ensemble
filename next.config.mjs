const supabase = process.env.NEXT_PUBLIC_SUPABASE_URL ? new URL(process.env.NEXT_PUBLIC_SUPABASE_URL) : null;
const long = "public, max-age=2592000, stale-while-revalidate=604800";
const security = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: "object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; frame-src https://www.aparat.com" },
];

export default {
  poweredByHeader: false,
  experimental: { serverActions: { bodySizeLimit: "5mb" } },
  outputFileTracingIncludes: { "/**": ["./src/styles/globals.css"] },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 480, 640, 750, 828, 1080, 1280, 1600],
    qualities: [80, 90],
    minimumCacheTTL: 2592000,
    remotePatterns: supabase ? [{ protocol: "https", hostname: supabase.hostname, pathname: "/storage/v1/object/public/media/**" }] : [],
  },
  headers: async () => [
    { source: "/:path*", headers: security },
    { source: "/fonts/:path*", headers: [{ key: "Cache-Control", value: long }] },
    { source: "/images/:path*", headers: [{ key: "Cache-Control", value: long }] },
  ],
};
