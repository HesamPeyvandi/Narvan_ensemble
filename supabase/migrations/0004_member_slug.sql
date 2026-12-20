-- نشانی انگلیسی (slug) برای صفحه‌ی هر عضو، مثلاً /members/hesam-peyvandi
-- اختیاری است: اگر خالی بماند، سایت از شناسه‌ی عضو استفاده می‌کند. اجرای دوباره‌ی این فایل مشکلی ایجاد نمی‌کند.
alter table public.members add column if not exists slug text;
alter table public.members drop constraint if exists members_slug_format;
alter table public.members add constraint members_slug_format check (slug is null or slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
create unique index if not exists members_slug_key on public.members (slug);

-- نشانی هفت عضو فعلی (از پنل مدیریت قابل ویرایش است)
update public.members m set slug = v.s
from (values
  ('حسام پیوندی','hesam-peyvandi'), ('نگین زحمتکش','negin-zahmatkesh'), ('زهرا قزوینی','zahra-ghazvini'),
  ('عماد عامری','emad-ameri'), ('پریا دامغانیان','paria-damghanian'), ('سبحان قزوینی‌نژاد','sobhan-ghazvininejad'),
  ('میثم سبحانی','meysam-sobhani')
) as v(n, s)
where m.full_name = v.n and m.slug is null and not exists (select 1 from public.members x where x.slug = v.s);
