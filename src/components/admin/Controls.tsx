"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useFormStatus } from "react-dom";
import { createClient } from "@/lib/supabase/client";

export function Submit({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return <button className="btn" disabled={pending}>{pending ? "در حال انجام…" : children}</button>;
}

export function Delete({ action }: { action: () => Promise<void> }) {
  const [sure, setSure] = useState(false);
  return sure ? (
    <form action={action} className="row"><Submit>بله، برای همیشه حذف شود</Submit><button type="button" className="ghost" onClick={() => setSure(false)}>انصراف</button></form>
  ) : <button type="button" className="danger" onClick={() => setSure(true)}>حذف</button>;
}

async function upload(file: File) {
  if (!["image/jpeg", "image/png", "image/webp"].includes(file.type) || file.size > 10485760) throw new Error("فقط JPG، PNG یا WebP تا ۱۰ مگابایت");
  const path = `${crypto.randomUUID()}.${file.type.split("/")[1]}`;
  const { error } = await createClient().storage.from("media").upload(path, file);
  if (error) throw new Error(`آپلود ناموفق بود: ${error.message}`);
  return path;
}

export function ImageField({ name, initial, base }: { name: string; initial: string; base: string }) {
  const [path, setPath] = useState(initial);
  const [status, setStatus] = useState("");
  return (
    <span className="drop">
      <input type="hidden" name={name} value={path} />
      {path && <img src={base + path} alt="" />}
      <input type="file" accept="image/jpeg,image/png,image/webp" onChange={async (e) => {
        const f = e.target.files?.[0];
        if (!f) return;
        setStatus("در حال آپلود…");
        try { setPath(await upload(f)); setStatus("آپلود شد؛ ذخیره را بزنید"); } catch (x) { setStatus((x as Error).message); }
      }} />
      {path && <button type="button" className="danger" onClick={() => setPath("")}>برداشتن عکس</button>}
      <small aria-live="polite">{status}</small>
    </span>
  );
}

export function GalleryUpload({ performance }: { performance: string }) {
  const [status, setStatus] = useState("");
  const router = useRouter();
  return (
    <label className="drop">افزودن عکس (چندتایی)
      <input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={async (e) => {
        const files = Array.from(e.target.files ?? []);
        let done = 0;
        for (const f of files) {
          setStatus(`در حال آپلود ${done + 1} از ${files.length}`);
          try {
            const storage_path = await upload(f);
            const { error } = await createClient().from("media_items").insert({ performance_id: performance, kind: "photo", storage_path });
            if (!error) done++;
          } catch {}
        }
        setStatus(`${done} از ${files.length} عکس اضافه شد`);
        e.target.value = "";
        router.refresh();
      }} />
      <small aria-live="polite">{status}</small>
    </label>
  );
}
