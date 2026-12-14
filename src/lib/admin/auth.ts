import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export async function requireAdmin() {
  const db = await createClient();
  const { data } = await db.auth.getUser();
  if (!data.user) redirect("/admin/login");
  const { data: row } = await db.from("admins").select("user_id").eq("user_id", data.user.id).maybeSingle();
  if (!row) redirect("/admin/login?error=1");
  return db;
}
