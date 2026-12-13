import { createClient } from "@supabase/supabase-js";
import { supabaseEnv } from "./supabase/env";

export type Member = { id: string; full_name: string; instrument: string; role_title: string; bio: string; photo_path: string | null; is_featured: boolean };
export type Performance = { id: string; slug: string; title: string; performed_on: string; venue: string; city: string; description: string; poster_path: string | null; is_featured: boolean; performance_categories: { name: string } | null };
export type Media = { id: string; kind: "photo" | "video_link"; storage_path: string | null; external_url: string | null; caption: string; media_categories: { name: string } | null };
export type Section = { key: string; content: Record<string, string> };

function db() {
  const { url, key } = supabaseEnv();
  return createClient(url, key, { auth: { persistSession: false } });
}
async function rows<T>(q: PromiseLike<{ data: unknown; error: { message: string } | null }>) {
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return data as T[];
}
export const imageUrl = (path: string) => `${supabaseEnv().url}/storage/v1/object/public/media/${path}`;
// فیلتر is_published اینجا هم لازم است تا مدیرِ واردشده پیش‌نویس‌ها را در سایت عمومی نبیند.
export const getSections = () => rows<Section>(db().from("home_sections").select("key,content").eq("is_visible", true).order("sort_order"));
export const getSettings = async () => (await rows<{ data: Record<string, any> }>(db().from("site_settings").select("data")))[0]?.data ?? {};
export const getMembers = () => rows<Member>(db().from("members").select("*").eq("is_published", true).order("sort_order"));
export const getPerformances = () => rows<Performance>(db().from("performances").select("*,performance_categories(name)").eq("is_published", true).order("performed_on", { ascending: false }));
export const getMedia = (id: string) => rows<Media>(db().from("media_items").select("*,media_categories(name)").eq("performance_id", id).order("sort_order"));
