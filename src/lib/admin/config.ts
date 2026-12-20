export type Field = { name: string; label: string; type?: "datetime" | "textarea" | "number" | "date" | "checkbox" | "image" | "category"; required?: boolean };
export type Entity = { table: string; label: string; title: string; order: string; key?: string; fixed?: boolean; photo?: string; sortable?: boolean; fields: Field[]; json?: { column: string; fields: Field[] } };

const sort: Field = { name: "sort_order", label: "ترتیب نمایش", type: "number" };
const flags: Field[] = [{ name: "is_published", label: "منتشر شود", type: "checkbox" }, { name: "is_featured", label: "در صفحه‌ی اصلی", type: "checkbox" }];
const name: Field = { name: "name", label: "نام", required: true };
const weight = (n: string, label: string): Field => ({ name: n, label, type: "number" });

export const entities: Record<string, Entity> = {
  members: { table: "members", photo: "photo_path", sortable: true, label: "اعضا", title: "full_name", order: "sort_order", fields: [
    { name: "full_name", label: "نام و نام خانوادگی", required: true },
      { name: "slug", label: "نشانی انگلیسی صفحه (اختیاری؛ مثلاً hesam-peyvandi)" }, { name: "instrument", label: "ساز" }, { name: "role_title", label: "نقش" },
    { name: "bio", label: "بیوگرافی", type: "textarea" }, { name: "extra", label: "توضیحات بیشتر", type: "textarea" },
    ...flags] },
  performances: { table: "performances", photo: "poster_path", label: "اجراها", title: "title", order: "performed_on", fields: [
    { name: "title", label: "عنوان", required: true }, { name: "slug", label: "نشانی انگلیسی (اختیاری)" },
    { name: "performed_on", label: "تاریخ اجرا", type: "date", required: true }, { name: "venue", label: "محل" }, { name: "city", label: "شهر" },
    { name: "description", label: "توضیحات", type: "textarea" }, { name: "extra", label: "اطلاعات بیشتر", type: "textarea" },
    { name: "category_id", label: "دسته", type: "category" }, ...flags] },
  upcoming: { table: "upcoming_performances", label: "اجراهای پیشِ رو", title: "title", order: "starts_at", fields: [
    { name: "title", label: "عنوان", required: true }, { name: "starts_at", label: "تاریخ و ساعت شروع (به وقت ایران)", type: "datetime" },
    { name: "venue", label: "محل" }, { name: "city", label: "شهر" }, { name: "description", label: "توضیحات", type: "textarea" },
    { name: "link", label: "لینک خرید بلیت یا اطلاعات بیشتر (اختیاری، https)" }, { name: "is_published", label: "منتشر شود", type: "checkbox" }] },
  categories: { table: "performance_categories", label: "دسته‌ی اجراها", title: "name", order: "name", fields: [name] },
  "media-categories": { table: "media_categories", label: "دسته‌ی رسانه", title: "name", order: "name", fields: [name] },
  home: { table: "home_sections", label: "صفحه‌ی اصلی", title: "key", order: "sort_order", key: "key", fixed: true, sortable: true,
    fields: [{ name: "is_visible", label: "نمایش داده شود", type: "checkbox" }],
    json: { column: "content", fields: [{ name: "title", label: "عنوان" }, { name: "text", label: "متن", type: "textarea" },
      { name: "slogan", label: "شعار (هیرو)" }, { name: "supporting", label: "متن کمکی (هیرو)" },
      { name: "image", label: "عکس (هیرو)", type: "image" }, { name: "video", label: "ویدیوی هیرو (لینک https فایل MP4، اختیاری)" }, { name: "position", label: "نقطه‌ی تمرکز عکس، مثل 50% 60%" }] } },
  settings: { table: "site_settings", label: "تنظیمات", title: "id", order: "id", fixed: true, fields: [],
    json: { column: "data", fields: [{ name: "title", label: "عنوان سایت" }, { name: "description", label: "توضیح سایت", type: "textarea" },
      { name: "logo", label: "لوگو", type: "image" }, { name: "favicon", label: "آیکون مرورگر (PNG)", type: "image" },
      { name: "email", label: "ایمیل" }, { name: "phone", label: "تلفن" }, { name: "instagram", label: "نشانی اینستاگرام" }, { name: "telegram", label: "نشانی تلگرام" }, { name: "devPhone", label: "شماره‌ی توسعه‌دهنده (لینک نام او در فوتر)" },
      weight("headingWeight", "وزن تیتر (۳۰۰ تا ۹۵۰)"), weight("bodyWeight", "وزن متن"), weight("displayWeight", "وزن نام گروه")] } },
};

export const sectionNames: Record<string, string> = { hero: "هیرو (بالای صفحه)", intro: "معرفی گروه", members: "اعضای منتخب", performances: "اجراهای منتخب", upcoming: "اجراهای پیشِ رو", sponsorship: "حمایت و همکاری", contact: "تماس" };
