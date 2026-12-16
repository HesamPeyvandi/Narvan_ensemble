import { Submit } from "@/components/admin/Controls";
import { importMembers } from "@/lib/admin/actions";
import { sampleMembers } from "@/lib/sample";
import { SortableList } from "@/components/admin/SortableList";
import Link from "next/link";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/admin/auth";
import { entities, sectionNames } from "@/lib/admin/config";
import { imageUrl } from "@/lib/data";

export default async function List({ params, searchParams }: { params: Promise<{ entity: string }>; searchParams: Promise<{ ok?: string }> }) {
  const { entity } = await params;
  const e = entities[entity];
  if (!e) notFound();
  const db = await requireAdmin();
  const { data, error } = await db.from(e.table).select("*").order(e.order);
  if (entity === "upcoming" && data) data.forEach((r) => (r.is_published = r.is_published && new Date(r.starts_at) > new Date()));
  return (
    <>
      <div className="head"><h1>{e.label}</h1>{!e.fixed && <Link className="btn" href={`/admin/${entity}/new`}>+ افزودن</Link>}</div>
      {(await searchParams).ok && <p className="alert" role="status">انجام شد ✓</p>}
      {error && <p className="alert" role="alert">خواندن اطلاعات ناموفق بود.</p>}
      {data?.length === 0 && <p className="card">هنوز چیزی ثبت نشده. با دکمه‌ی «افزودن» شروع کنید.</p>}
      {entity === "members" && sampleMembers.some((s) => !data?.some((r) => r.full_name === s.full_name)) && (
        <form className="card" action={importMembers}>
          <p>برای گذاشتن عکس، اول اعضا باید ثبت شوند. بعد روی هر نام بزنید، عکس را انتخاب کنید و «ذخیره» را بزنید.</p>
          <Submit>ثبت هفت عضو گروه</Submit>
        </form>
      )}
      {e.sortable && data && data.length > 1 && (
        <SortableList slug={entity} items={data.map((r) => {
          const id = String(r[e.key ?? "id"]);
          const visible: boolean | undefined = r.is_published ?? r.is_visible;
          return { id, href: `/admin/${entity}/${id}`, title: entity === "home" ? sectionNames[id] ?? id : r[e.title], image: r.photo_path ? imageUrl(r.photo_path) : null, badge: visible === undefined ? null : visible ? "نمایان" : "پنهان" };
        })} />
      )}
      <ul className="items" hidden={!!e.sortable && (data?.length ?? 0) > 1}>
        {data?.map((r) => {
          const id = String(r[e.key ?? "id"]);
          const title: string = entity === "settings" ? "تنظیمات کلی سایت" : entity === "home" ? sectionNames[id] ?? id : r[e.title];
          const image = r.photo_path || r.poster_path;
          const visible: boolean | undefined = r.is_published ?? r.is_visible;
          return (
            <li key={id}>
              <Link className="card" href={`/admin/${entity}/${id}`}>
                {image ? <img className="avatar" src={imageUrl(image)} alt="" /> : <span className="avatar">{title.slice(0, 1)}</span>}
                <strong>{title}</strong>
                {visible !== undefined && <span className={visible ? "badge" : "badge off"}>{visible ? "نمایان" : "پنهان"}</span>}
                <span>ویرایش</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
