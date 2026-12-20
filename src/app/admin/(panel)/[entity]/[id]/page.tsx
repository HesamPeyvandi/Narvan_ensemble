import { JalaliDate } from "@/components/admin/JalaliDate";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Delete, GalleryUpload, ImageField, Submit } from "@/components/admin/Controls";
import { remove, removeMedia, save, saveMedia, uploadPhoto } from "@/lib/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { entities, sectionNames, type Field } from "@/lib/admin/config";
import { imageUrl } from "@/lib/data";

export default async function Edit({ params, searchParams }: { params: Promise<{ entity: string; id: string }>; searchParams: Promise<{ ok?: string; error?: string; msg?: string }> }) {
  const { entity, id } = await params;
  const e = entities[entity];
  if (!e) notFound();
  const db = await requireAdmin();
  const q = await searchParams;
  let row: Record<string, any> = {};
  if (id !== "new") {
    const { data } = await db.from(e.table).select("*").eq(e.key ?? "id", entity === "settings" ? true : id).maybeSingle();
    if (!data) notFound();
    row = data;
  }
  const cats = entity === "performances" ? (await db.from("performance_categories").select("*")).data ?? [] : [];
  const mediaCats = entity === "performances" ? (await db.from("media_categories").select("*")).data ?? [] : [];
  const media = entity === "performances" && id !== "new" ? (await db.from("media_items").select("*").eq("performance_id", id).order("sort_order").order("created_at")).data ?? [] : [];
  const images: string[] = [];
  const field = (f: Field, values: Record<string, any>) => {
    const v = values[f.name] ?? "";
    if (f.type === "datetime") {
      const d = v ? new Date(v) : null;
      const date = d ? d.toLocaleDateString("sv-SE", { timeZone: "Asia/Tehran" }) : "";
      const time = d ? d.toLocaleTimeString("sv-SE", { timeZone: "Asia/Tehran", hour: "2-digit", minute: "2-digit" }) : "20:00";
      return (
        <div key={f.name} className="field wide">{f.label}
          <span className="row"><JalaliDate name={f.name + "_date"} initial={date} /><input type="time" aria-label="ساعت" name={f.name + "_time"} defaultValue={time} required style={{ width: "8rem" }} /></span>
        </div>
      );
    }
    if (f.type === "image") images.push(v);
    return (
      <label key={f.name} className={f.type === "checkbox" ? "field switch" : f.type === "textarea" || f.type === "image" ? "field wide" : "field"}>{f.label}
        {f.type === "textarea" ? <textarea name={f.name} defaultValue={v} rows={4} />
          : f.type === "image" ? <ImageField name={f.name} initial={v} base={imageUrl("")} />
          : f.type === "category" ? <select name={f.name} defaultValue={v}><option value="">بدون دسته</option>{cats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          : f.type === "checkbox" ? <input type="checkbox" name={f.name} defaultChecked={Boolean(v)} />
          : f.type === "date" ? <JalaliDate name={f.name} initial={v} />
          : <input name={f.name} type={f.type ?? "text"} defaultValue={v} required={f.required} />}
      </label>
    );
  };
  const inputs = [...e.fields.map((f) => field(f, row)), ...(e.json?.fields.filter((f) => entity !== "home" || id === "hero" || ["title", "text"].includes(f.name)).map((f) => field(f, row[e.json!.column] ?? {})) ?? [])];
  return (
    <>
      <div className="head"><h1>{id === "new" ? "افزودن" : "ویرایش"}: {entity === "home" ? sectionNames[id] : e.label}</h1><Link className="ghost" href={`/admin/${entity}`}>بازگشت</Link></div>
      {q.ok && <p className="alert" role="status">ذخیره شد ✓</p>}
      {q.error && !q.msg && <p className="alert" role="alert">انجام نشد. مقادیر تکراری یا وابستگی‌ها را بررسی کنید.</p>}
      {q.msg && <p className="alert" role="alert">{q.msg}</p>}
      {e.photo && id !== "new" && (
        <form className="card drop" action={uploadPhoto.bind(null, entity, id)}>
          <strong>عکس</strong>
          {row[e.photo] && <img src={imageUrl(row[e.photo])} alt="" />}
          <input type="file" name="file" aria-label="انتخاب عکس" accept="image/jpeg,image/png,image/webp" required />
          <Submit>آپلود و ذخیره‌ی عکس</Submit>
          <small>JPG، PNG یا WebP تا ۴ مگابایت</small>
        </form>
      )}
      {e.photo && id === "new" && <p className="alert">اول «ذخیره» کنید؛ بعد کادر آپلود عکس ظاهر می‌شود.</p>}
      <form className="card form" key={JSON.stringify(row)} action={save.bind(null, entity, id)}>
        {inputs}
        <input type="hidden" name="_old" value={images.filter(Boolean).join("|")} />
        <div className="savebar"><Submit>ذخیره‌ی تغییرات</Submit></div>
      </form>
      {!e.fixed && id !== "new" && <Delete action={remove.bind(null, entity, id)} />}
      {entity === "performances" && id !== "new" && (
        <section className="card">
          <h2>گالری</h2>
          <GalleryUpload performance={id} />
          <div className="gallery-admin">
          {[...media, null].map((m) => (
            <div key={m?.id ?? "video"} >
              <form action={saveMedia.bind(null, id, m?.id ?? null)} >
                {m?.storage_path && <img src={imageUrl(m.storage_path)} alt="" />}
                {m ? m.external_url && <span dir="ltr">{m.external_url}</span> : <textarea name="url" rows={3} placeholder="کد امبد آپارات (iframe یا script) یا لینک ویدیو" required dir="ltr" />}
                <input name="caption" defaultValue={m?.caption} placeholder="زیرنویس" />
                <select name="category_id" aria-label="دسته‌ی رسانه" defaultValue={m?.category_id ?? ""}><option value="">دسته</option>{mediaCats.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
                <Submit>{m ? "ذخیره" : "افزودن ویدیو"}</Submit>
              </form>
              {m && <Delete action={removeMedia.bind(null, id, m.id)} />}
            </div>
          ))}
          </div>
        </section>
      )}
    </>
  );
}
