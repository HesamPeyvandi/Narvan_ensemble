import { createClient } from "@supabase/supabase-js";
import { classifySource, deviceInfo, isBot, parseUA } from "@/lib/analytics/parse";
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
    if (text.length > 16_000) return done();
    const body = JSON.parse(text);
    // چند رویداد در یک درخواست ارسال می‌شود تا مصرف Vercel کم بماند
    const events: Record<string, unknown>[] = (Array.isArray(body.events) ? body.events : [body]).slice(0, 20);

    let city = h.get("x-vercel-ip-city") ?? "";
    try { city = decodeURIComponent(city); } catch {}
    const who = { p_ip: h.get("x-real-ip") ?? h.get("x-forwarded-for")?.split(",")[0].trim() ?? "", p_ua: ua };
    const { url, key } = supabaseEnv();
    const db = createClient(url, key, { auth: { persistSession: false } });

    for (const d of events) {
      const path = str(d.path);
      if (!path.startsWith("/") || path.startsWith("/admin")) continue;
      const first = d.first === true;
      const utm = { utm_source: str(d.utm_source, 60), utm_medium: str(d.utm_medium, 60), utm_campaign: str(d.utm_campaign, 60) };
      const view = d.type === "view" || d.type === "notfound";
      const src = view && first ? classifySource(str(d.referrer, 500), utm.utm_source, ua, host) : { source: "", ref_host: "" };
      await db.rpc("track", {
        p: {
          type: str(d.type, 10), path, name: str(d.name, 160), gone: d.gone === true,
          value: typeof d.value === "number" && Number.isFinite(d.value) ? String(Math.round(d.value * 1000) / 1000) : null,
          ...src, ...(first ? utm : {}), ...parseUA(ua), ...(view ? deviceInfo(ua, str(d.model, 40), str(d.osv, 16)) : {}),
          screen: str(d.screen, 12), lang: str(d.lang, 12), country: h.get("x-vercel-ip-country") ?? "", city,
        },
        ...who,
      });
    }
  } catch {
    // آمار هیچ‌وقت نباید روی تجربه‌ی بازدیدکننده اثر بگذارد
  }
  return done();
}
