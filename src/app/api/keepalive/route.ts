import { createClient } from "@supabase/supabase-js";
import { timingSafeEqual } from "node:crypto";
import { supabaseEnv } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";

function authorized(header: string | null) {
  const secret = process.env.CRON_SECRET;
  if (!secret) return true; // تا وقتی کلید تنظیم نشده، مثل قبل کار می‌کند
  const a = Buffer.from(header ?? "");
  const b = Buffer.from(`Bearer ${secret}`);
  return a.length === b.length && timingSafeEqual(a, b);
}

// یک خواندن ساده از دیتابیس؛ برای اینکه پروژه‌ی Supabase بی‌فعالیت و متوقف نشود
export async function GET(req: Request) {
  if (!authorized(req.headers.get("authorization"))) return new Response("Unauthorized", { status: 401, headers: { "Cache-Control": "no-store" } });
  const { url, key } = supabaseEnv();
  const db = createClient(url, key, { auth: { persistSession: false }, global: { fetch: (i, o) => fetch(i, { ...o, cache: "no-store" }) } });
  const { error } = await db.from("site_settings").select("id").limit(1);
  return Response.json({ ok: !error }, { status: error ? 503 : 200, headers: { "Cache-Control": "no-store" } });
}
