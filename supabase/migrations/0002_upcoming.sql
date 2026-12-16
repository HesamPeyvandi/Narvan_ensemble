create table if not exists public.upcoming_performances (
  id uuid primary key default gen_random_uuid(),
  title text not null, starts_at timestamptz not null,
  venue text not null default '', city text not null default '',
  description text not null default '', link text check (link is null or link ~ '^https://'),
  is_published boolean not null default false, created_at timestamptz not null default now()
);
alter table public.upcoming_performances enable row level security;
revoke all on public.upcoming_performances from anon, authenticated;
grant select on public.upcoming_performances to anon, authenticated;
grant insert, update, delete on public.upcoming_performances to authenticated;
create policy public_read on public.upcoming_performances for select using (is_published);
create policy admin_all on public.upcoming_performances for all to authenticated using (public.is_admin()) with check (public.is_admin());

-- بخش جدید زیر اعضا در صفحه‌ی اصلی
update public.home_sections set sort_order = sort_order + 1 where key in ('performances','sponsorship','contact') and not exists (select 1 from public.home_sections where key = 'upcoming');
insert into public.home_sections (key, sort_order, content) values ('upcoming', 4, '{"title":"اجراهای پیشِ رو"}') on conflict (key) do nothing;
