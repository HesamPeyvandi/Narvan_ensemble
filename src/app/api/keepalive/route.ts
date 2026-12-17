import { createClient } from "@supabase/supabase-js";
import { supabaseEnv } from "@/lib/supabase/env";

export const dynamic = "force-dynamic";

// یک خواندن ساده از دیتابیس؛ برای اینکه پروژه‌ی Supabase بی‌فعالیت و متوقف نشود
export async function GET() {
  const { url, key } = supabaseEnv();
  const db = createClient(url, key, { auth: { persistSession: false }, global: { fetch: (i, o) => fetch(i, { ...o, cache: "no-store" }) } });
  const { error } = await db.from("site_settings").select("id").limit(1);
  return Response.json({ ok: !error }, { status: error ? 503 : 200, headers: { "Cache-Control": "no-store" } });
}
