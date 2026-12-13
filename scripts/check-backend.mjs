import { createClient } from "@supabase/supabase-js";

const db = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);
const read = await db.from("home_sections").select("key");
const write = await db.from("members").insert({ full_name: "test" });
const readOk = !read.error && read.data.length === 6;
const blocked = write.error?.code === "42501";
console.log(readOk ? "✓ خواندن عمومی" : `✗ خواندن: ${read.error?.message ?? "داده ناقص"}`);
console.log(blocked ? "✓ نوشتن ناشناس مسدود است" : `✗ نوشتن: ${write.error?.message ?? "مسدود نشد!"}`);
process.exitCode = readOk && blocked ? 0 : 1;
