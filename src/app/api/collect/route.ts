import { createClient } from "@supabase/supabase-js";
import { classifySource, isBot, parseUA } from "@/lib/analytics/parse";
import { supabaseEnv } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";

const done = () => new Response(null, { status: 204 });
const str = (v: unknown, max = 200) => (typeof v === "string" ? v.slice(0, max) : "");

// دریافت رویدادهای آمار. IP فقط برای ساخت هش روزانه به پایگاه‌داده داده می‌شود و ذخیره نمی‌شود.
export async function POST(req: Request) {
  try {
    const h = req.headers;
    const ua = h.get("user-agent") ?? "";
    const host = h.get("host") ?? "";
    const origin = h.get("origin");
    if (origin && new URL(origin).host !== host) return done();
    if (isBot(ua) || h.get("sec-gpc") === "1") return done();
    if (/sb-[^=;]*-auth-token/.test(h.get("cookie") ?? "")) return done(); // بازدیدهای خود مدیر شمرده نمی‌شود
    const text = await req.text();
    if (text.length > 2048) return done();
    const d = JSON.parse(text);
    const path = str(d.path);
    if (!path.startsWith("/") || path.startsWith("/admin")) return done();

    const first = d.first === true;
    const utm = { utm_source: str(d.utm_source, 60), utm_medium: str(d.utm_medium, 60), utm_campaign: str(d.utm_campaign, 60) };
    const src = d.type === "view" && first ? classifySource(str(d.referrer, 500), utm.utm_source, ua, host) : { source: "", ref_host: "" };
    let city = h.get("x-vercel-ip-city") ?? "";
    try { city = decodeURIComponent(city); } catch {}

    const { url, key } = supabaseEnv();
    const db = createClient(url, key, { auth: { persistSession: false } });
    await db.rpc("track", {
      p: {
        type: str(d.type, 10), path, name: str(d.name, 160), value: typeof d.value === "number" && Number.isFinite(d.value) ? String(Math.round(d.value * 1000) / 1000) : null,
        ...src, ...(first ? utm : {}), ...parseUA(ua), screen: str(d.screen, 12), lang: str(d.lang, 12), country: h.get("x-vercel-ip-country") ?? "", city,
      },
      p_ip: h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "",
      p_ua: ua,
    });
  } catch {
    // آمار هیچ‌وقت نباید روی تجربه‌ی بازدیدکننده اثر بگذارد
  }
  return done();
}
