// دریافت گزارش‌های Content-Security-Policy-Report-Only؛ فقط در لاگ Vercel ثبت می‌شود و چیزی ذخیره نمی‌کند.
export async function POST(req: Request) {
  const text = (await req.text()).slice(0, 4000);
  console.warn("[csp-report]", text);
  return new Response(null, { status: 204 });
}
