const headers = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: "object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; frame-src https://www.aparat.com" },
];

export default { poweredByHeader: false, experimental: { serverActions: { bodySizeLimit: "5mb" } }, outputFileTracingIncludes: { "/**": ["./src/styles/globals.css"] }, headers: async () => [{ source: "/:path*", headers }] };
