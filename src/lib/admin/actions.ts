"use server";
import { revalidatePath, updateTag } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { aparatHash } from "@/lib/aparat";
import { sampleMembers } from "@/lib/sample";
import { createClient } from "@/lib/supabase/server";
import { requireAdmin } from "./auth";
import { entities, type Field } from "./config";

export async function login(form: FormData) {
  const db = await createClient();
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim().slice(0, 64) || "unknown";
  // اگر جدول محدودیت هنوز ساخته نشده باشد، ورود مسدود نمی‌شود
  const { data: blocked } = await db.rpc("login_blocked", { p_ip: ip });
  if (blocked === true) redirect("/admin/login?error=locked");
  const { error } = await db.auth.signInWithPassword({ email: String(form.get("email")), password: String(form.get("password")) });
  if (error) await db.rpc("login_failed", { p_ip: ip });
  redirect(error ? "/admin/login?error=1" : "/admin");
}
export async function logout() {
  await (await createClient()).auth.signOut();
  redirect("/admin/login");
}

function read(fields: Field[], form: FormData) {
  return Object.fromEntries(fields.map((f) => {
    const v = String(form.get(f.name) ?? "").trim();
    if (f.type === "checkbox") return [f.name, v === "on"];
    if (f.type === "datetime") return [f.name, `${form.get(f.name + "_date")}T${form.get(f.name + "_time") || "20:00"}:00+03:30`];
    if (f.type === "number") return [f.name, v === "" ? null : Number(v)];
    if (f.type === "image" || f.type === "category" || f.name === "link") return [f.name, v || null];
    return [f.name, v];
  }));
}

export async function save(slug: string, id: string, form: FormData) {
  const db = await requireAdmin();
  const e = entities[slug];
  const values: Record<string, unknown> = read(e.fields, form);
  if (e.json) values[e.json.column] = read(e.json.fields, form);
  if (slug === "members" && id === "new") {
    const { data: last } = await db.from("members").select("sort_order").order("sort_order", { ascending: false }).limit(1);
    values.sort_order = (last?.[0]?.sort_order ?? 0) + 1;
  }
  if ("slug" in values) {
    // نشانی انگلیسی: حروف کوچک، عدد و خط تیره؛ خالی یعنی استفاده از شناسه
    const s = String(values.slug ?? "").trim().toLowerCase().replace(/\s+/g, "-");
    if (s && !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(s)) redirect(`/admin/${slug}/${id}?msg=${encodeURIComponent("نشانی انگلیسی فقط می‌تواند حروف کوچک انگلیسی، عدد و خط تیره باشد (مثلاً hesam-peyvandi)")}`);
    values.slug = s || null;
  }
  if (slug === "upcoming" && values.link && !/^https:\/\//.test(String(values.link))) redirect(`/admin/${slug}/${id}?msg=${encodeURIComponent("لینک باید با https شروع شود")}`);
  if (slug === "performances") values.slug ||= `p-${Date.now()}`;
  const key = e.key ?? "id";
  const q = id === "new" ? db.from(e.table).insert(values) : db.from(e.table).update(values).eq(key, slug === "settings" ? true : id);
  const { data, error } = await q.select();
  if (error || !data?.length) redirect(`/admin/${slug}/${id}?msg=${encodeURIComponent(error ? (error.code === "23505" ? "این نشانی قبلاً برای مورد دیگری ثبت شده است؛ نشانی دیگری انتخاب کنید" : `خطا: ${error.message}`) : "دسترسی مدیر ندارید")}`);
  // فایل‌های جایگزین‌شده از Storage پاک می‌شوند
  const kept = Array.from(form.entries()).filter(([k]) => k !== "_old").map(([, v]) => v);
  const old = String(form.get("_old") ?? "").split("|").filter((p) => p && !kept.includes(p));
  if (old.length) await db.storage.from("media").remove(old);
  bust();
  redirect(`/admin/${slug}/${data[0][key]}?ok=1`);
}

export async function remove(slug: string, id: string) {
  const db = await requireAdmin();
  const e = entities[slug];
  if (e.fixed) redirect(`/admin/${slug}`);
  const { data: media } = slug === "performances" ? await db.from("media_items").select("storage_path").eq("performance_id", id) : { data: [] };
  const { data, error } = await db.from(e.table).delete().eq("id", id).select();
  if (error || !data?.length) redirect(`/admin/${slug}/${id}?error=1`);
  const paths = [data[0].photo_path, data[0].poster_path, ...(media ?? []).map((m) => m.storage_path)].filter(Boolean);
  if (paths.length) await db.storage.from("media").remove(paths);
  bust();
  redirect(`/admin/${slug}?ok=1`);
}

export async function saveMedia(performance: string, id: string | null, form: FormData) {
  const db = await requireAdmin();
  const values = { caption: String(form.get("caption") ?? ""), category_id: String(form.get("category_id") || "") || null };
  const link = String(form.get("url") ?? "");
  const hash = aparatHash(link);
  if (!id && !hash && !link.startsWith("https://")) redirect(`/admin/performances/${performance}?error=1`);
  const { error } = id
    ? await db.from("media_items").update(values).eq("id", id)
    : await db.from("media_items").insert({ ...values, sort_order: 0, performance_id: performance, kind: "video_link", external_url: hash ? `https://www.aparat.com/v/${hash}` : link });
  if (!error) bust();
  redirect(`/admin/performances/${performance}?${error ? "error" : "ok"}=1`);
}

export async function removeMedia(performance: string, id: string) {
  const db = await requireAdmin();
  const { data } = await db.from("media_items").delete().eq("id", id).select();
  if (data?.[0]?.storage_path) await db.storage.from("media").remove([data[0].storage_path]);
  if (data?.length) bust();
  redirect(`/admin/performances/${performance}?${data?.length ? "ok" : "error"}=1`);
}

export async function importMembers() {
  const db = await requireAdmin();
  const { data, error } = await db.from("members").select("full_name");
  if (error) redirect("/admin/members");
  const have = new Set(data.map((m) => m.full_name));
  const missing = sampleMembers.filter((m) => !have.has(m.full_name)).map((m, i) => ({
    full_name: m.full_name, slug: m.slug ?? null, instrument: m.instrument, sort_order: have.size + i + 1, is_published: true, is_featured: true,
  }));
  if (missing.length) await db.from("members").insert(missing);
  bust();
  redirect("/admin/members?ok=1");
}

export async function uploadPhoto(slug: string, id: string, form: FormData) {
  const db = await requireAdmin();
  const e = entities[slug];
  const back = `/admin/${slug}/${id}`;
  const fail = (m: string): never => redirect(`${back}?msg=${encodeURIComponent(m)}`);
  const file = form.get("file");
  if (!e.photo) fail("این بخش عکس ندارد");
  if (!(file instanceof File) || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) fail("فقط JPG، PNG یا WebP");
  const f = file as File;
  if (f.size > 4 * 1024 * 1024) fail("حجم عکس باید کمتر از ۴ مگابایت باشد");
  const path = `${Date.now()}-${Math.round(Math.random() * 1e6)}.${f.type.split("/")[1]}`;
  const up = await db.storage.from("media").upload(path, f, { contentType: f.type });
  if (up.error) fail(`آپلود ناموفق: ${up.error.message}`);
  const { data: before } = await db.from(e.table).select("*").eq("id", id).maybeSingle();
  const { data, error } = await db.from(e.table).update({ [e.photo!]: path }).eq("id", id).select();
  if (error || !data?.length) fail(`ذخیره ناموفق: ${error?.message ?? "دسترسی مدیر ندارید"}`);
  const old = before?.[e.photo!];
  if (old) await db.storage.from("media").remove([old]);
  bust();
  redirect(`${back}?ok=1`);
}

export async function reorder(slug: string, ids: string[]) {
  const db = await requireAdmin();
  const e = entities[slug];
  if (!e?.sortable) return false;
  const res = await Promise.all(ids.map((id, i) => db.from(e.table).update({ sort_order: i + 1 }).eq(e.key ?? "id", id).select()));
  const ok = res.every((r) => !r.error && r.data?.length);
  if (ok) bust();
  return ok;
}

function bust() {
  updateTag("db");
  revalidatePath("/", "layout");
}
export async function refreshSite() {
  await requireAdmin();
  bust();
}
