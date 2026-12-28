// تست مایگریشن و سیاست‌های امنیتی روی Postgres درون‌حافظه‌ای (جایگزین ساده برای auth و storage)
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const db = new PGlite();
await db.exec(`
  create role anon; create role authenticated;
  create schema auth; create table auth.users (id uuid primary key);
  create function auth.uid() returns uuid language sql stable as $$ select nullif(current_setting('test.uid', true), '')::uuid $$;
  create schema storage;
  create table storage.buckets (id text primary key, name text, public boolean, file_size_limit int, allowed_mime_types text[]);
  create table storage.objects (bucket_id text); alter table storage.objects enable row level security;
  grant usage on schema public, auth, storage to anon, authenticated;
  grant insert on storage.objects to anon, authenticated;
`);
await db.exec(readFileSync(new URL("../migrations/0001_init.sql", import.meta.url), "utf8"));

await db.exec(readFileSync(new URL("../migrations/0002_upcoming.sql", import.meta.url), "utf8"));
await db.exec(readFileSync(new URL("../migrations/0003_login_throttle.sql", import.meta.url), "utf8"));
await db.exec(readFileSync(new URL("../migrations/0004_member_slug.sql", import.meta.url), "utf8"));
const analytics = readFileSync(new URL("../migrations/0005_analytics.sql", import.meta.url), "utf8");
await db.exec(analytics); await db.exec(analytics); // اجرای دوباره باید بی‌خطا باشد
const analytics2 = readFileSync(new URL("../migrations/0006_analytics_devices.sql", import.meta.url), "utf8");
await db.exec(analytics2); await db.exec(analytics2);
const analytics3 = readFileSync(new URL("../migrations/0007_analytics_online.sql", import.meta.url), "utf8");
await db.exec(analytics3); await db.exec(analytics3);
const admin = "00000000-0000-0000-0000-000000000001", other = "00000000-0000-0000-0000-000000000002";
await db.exec(`
  insert into auth.users values ('${admin}'), ('${other}'); insert into public.admins values ('${admin}');
  insert into performances (slug,title,performed_on,is_published) values ('open','a','2026-01-01',true), ('draft','b','2026-01-02',false);
  insert into media_items (performance_id,kind,storage_path) select id,'photo',slug from performances;
`);
const as = async (role, uid = "") => db.exec(`reset role; set test.uid = '${uid}'; set role ${role}`);
const count = async (t) => (await db.query(`select count(*)::int as n from ${t}`)).rows[0].n;
const add = `insert into members (full_name) values ('x')`;

await db.exec("insert into upcoming_performances (title,starts_at,is_published) values ('a',now(),true),('b',now(),false)");
await as("anon");
assert.equal((await db.query("select public.login_blocked('1.2.3.4') as b")).rows[0].b, false);
for (let i = 0; i < 5; i++) await db.query("select public.login_failed('1.2.3.4')");
assert.equal((await db.query("select public.login_blocked('1.2.3.4') as b")).rows[0].b, true);
assert.equal((await db.query("select public.login_blocked('5.6.7.8') as b")).rows[0].b, false);
await assert.rejects(db.query("select * from login_attempts"));
assert.equal(await count("upcoming_performances"), 1);
await assert.rejects(db.query("insert into upcoming_performances (title,starts_at) values ('x',now())"));
assert.equal(await count("performances"), 1);
assert.equal(await count("media_items"), 1);
await assert.rejects(db.query(add));
await assert.rejects(db.query("select * from admins"));
await as("authenticated", other);
await assert.rejects(db.query(add));
await assert.rejects(db.query("insert into storage.objects values ('media')"));
for (const sql of ["update performances set title = 'hacked' returning 1", "delete from performances returning 1"]) {
  assert.equal((await db.query(sql)).rows.length, 0);
}
await assert.rejects(db.query(`insert into admins values ('${other}')`));
await as("authenticated", admin);
await db.query(add);
await db.query("insert into storage.objects values ('media')");
assert.equal(await count("performances"), 2);
await assert.rejects(db.query("insert into media_items (kind,storage_path) values ('photo','orphan')"));
console.log("✓ مایگریشن و RLS درست کار می‌کنند");

// نشانی انگلیسی اعضا: یکتا، فقط a-z و 0-9 و خط تیره، و خالی (null) برای چند عضو مجاز است
await as("authenticated", admin);
await db.exec("insert into members (full_name, slug) values ('الف','ali-test'), ('ب',null), ('ج',null)");
await assert.rejects(db.query("insert into members (full_name, slug) values ('د','ali-test')"), "slug تکراری باید رد شود");
for (const bad of ["Ali", "ali_test", "-ali", "ali-", "علی", "a--b", ""]) await assert.rejects(db.query("insert into members (full_name, slug) values ('x', $1)", [bad]), `slug نامعتبر «${bad}» باید رد شود`);
await as("anon");
assert.equal((await db.query("select slug from members where slug = 'ali-test'")).rows.length, 0, "عضو منتشرنشده برای عموم دیده نمی‌شود");
console.log("members slug: OK");

// آمار: عموم فقط از طریق track می‌نویسد و هیچ‌چیز نمی‌خواند؛ گزارش فقط برای مدیر
await as("anon");
const hit = (p, ip = "1.1.1.1") => db.query("select track($1::jsonb, $2, 'ua')", [JSON.stringify(p), ip]);
await hit({ type: "view", path: "/", source: "instagram" });
await hit({ type: "leave", path: "/", value: 30, name: "80" });
await hit({ type: "click", path: "/", name: "همه‌ی اعضا" });
await hit({ type: "view", path: "/members" });
await hit({ type: "view", path: "/", source: "google" }, "2.2.2.2");
await hit({ type: "bogus", path: "/" }); await hit({ type: "view", path: "http://evil" });
await assert.rejects(db.query("select * from analytics_events"), "عموم نباید رویدادها را بخواند");
await assert.rejects(db.query("insert into analytics_events(type,path,visitor) values ('view','/','x')"), "عموم نباید مستقیم بنویسد");
const range = "select analytics_report(now() - interval '1 day', now() + interval '1 minute') as r";
await assert.rejects(db.query(range), "عموم نباید گزارش بگیرد");
await as("authenticated", other);
await assert.rejects(db.query(range), "کاربر غیرمدیر نباید گزارش بگیرد");
await as("authenticated", admin);
const r = (await db.query(range)).rows[0].r;
assert.equal(r.now.visitors, 2); assert.equal(r.now.views, 3); assert.equal(r.now.sessions, 2); assert.equal(r.now.bounce, 50);
assert.deepEqual(r.sources.map((x) => x.label).sort(), ["google", "instagram"]);
assert.equal(r.pages.find((x) => x.path === "/").scroll, 80);
assert.equal(r.clicks[0].label, "همه‌ی اعضا"); assert.equal(r.online, 2);
assert.deepEqual(r.trails[0].steps, ["/", "/members"]);
await as("anon");
for (let i = 0; i < 200; i++) await hit({ type: "click", path: "/", name: "x" }, "9.9.9.9");
await as("authenticated", admin);
assert.ok((await db.query(range)).rows[0].r.clicks[0].n <= 150, "سقف ۱۵۰ رویداد در ۱۰ دقیقه برای هر بازدیدکننده");
console.log("analytics: OK");

// نسخه‌ی ۲: خروج فوری و مدل دستگاه
const liveCount = async () => { await as("authenticated", admin); return (await db.query(range)).rows[0].r.online; };
const before = await liveCount();
await as("anon"); await hit({ type: "view", path: "/", model: "Samsung SM-S918B", os_version: "Android 14" }, "7.7.7.7");
assert.equal(await liveCount(), before + 1);
await as("anon"); await hit({ type: "leave", path: "/", value: 3, gone: "closed" }, "7.7.7.7");
await hit({ type: "vital", path: "/", name: "CLS", value: 0 }, "7.7.7.7"); // معیار سرعت بعد از خروج نباید دوباره آنلاینش کند
assert.equal(await liveCount(), before, "بعد از خروج باید همان لحظه کم شود");
await as("anon"); await hit({ type: "ping", path: "/" }, "7.7.7.7"); await hit({ type: "bye", path: "/" }, "7.7.7.7");
assert.equal(await liveCount(), before);
const devices = "select analytics_devices(now() - interval '1 day', now() + interval '1 minute') as r";
await as("authenticated", admin);
const dv = (await db.query(devices)).rows[0].r;
assert.ok(dv.models.some((x) => x.label === "Samsung SM-S918B") && dv.versions[0].label === "Android 14");
await as("anon"); await assert.rejects(db.query(devices), "عموم نباید مدل‌ها را بخواند");
console.log("analytics v2: OK");

// رفتن به تب دیگر نباید فوراً کم کند، ولی مهلتش کوتاه است
await as("anon"); await hit({ type: "view", path: "/" }, "8.8.8.8");
const n1 = await liveCount();
await as("anon"); await hit({ type: "leave", path: "/", value: 2, gone: "hidden" }, "8.8.8.8");
assert.equal(await liveCount(), n1, "تب دیگر: هنوز آنلاین");
await db.query("reset role"); await db.query("update analytics_live set seen = seen - interval '61 seconds'");
await as("authenticated", admin); assert.ok((await db.query(range)).rows[0].r.online < n1, "بعد از مهلت باید کم شود");
console.log("analytics online: OK");
