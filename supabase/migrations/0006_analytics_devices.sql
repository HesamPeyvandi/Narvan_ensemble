-- آمار، نسخه‌ی ۲: خروج فوری از فهرست آنلاین‌ها و مدل/نسخه‌ی دستگاه. بعد از 0005 اجرا شود؛ اجرای دوباره مشکلی ندارد.
alter table public.analytics_events add column if not exists model text not null default '';
alter table public.analytics_events add column if not exists os_version text not null default '';

create or replace function public.track(p jsonb, p_ip text, p_ua text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'Asia/Tehran')::date;
  s text; v text; t text := p->>'type'; n int;
begin
  if t is null or t not in ('view','leave','click','vital','error','notfound','ping','bye') then return; end if;
  if coalesce(p->>'path','') !~ '^/' then return; end if;
  insert into public.analytics_salt(day, salt) values (today, gen_random_uuid()::text) on conflict (day) do nothing;
  delete from public.analytics_salt where day < today - 1;  -- با حذف نمک، هش‌های قدیمی قابل‌بازسازی نیستند
  select salt into s from public.analytics_salt where day = today;
  v := left(encode(sha256(convert_to(s || '|' || coalesce(p_ip,'') || '|' || coalesce(p_ua,''), 'UTF8')), 'hex'), 20);

  -- آنلاین‌ها: با ترک یا پنهان شدن صفحه همان لحظه حذف می‌شود؛ اگر پیام خروج نرسد، بعد از ۳ دقیقه منقضی می‌شود
  if t = 'bye' or p->>'gone' = 'true' then
    delete from public.analytics_live where visitor = v;
  elsif t in ('view','click','notfound','ping') then
    insert into public.analytics_live(visitor, path) values (v, left(p->>'path', 200))
      on conflict (visitor) do update set path = excluded.path, seen = now();
  end if;
  delete from public.analytics_live where seen < now() - interval '3 minutes';
  if t in ('ping','bye') then return; end if;

  -- سقف‌ها در برابر سوءاستفاده: هر بازدیدکننده در ۱۰ دقیقه و کل سایت در هر روز
  select count(*) into n from public.analytics_events where visitor = v and ts > now() - interval '10 minutes';
  if n >= 150 then return; end if;
  update public.analytics_salt set events = events + 1 where day = today returning events into n;
  if n > 30000 then return; end if;

  insert into public.analytics_events(type, path, visitor, name, value, source, ref_host, utm_source, utm_medium, utm_campaign, device, os, browser, screen, lang, country, city, model, os_version)
  values (t, left(p->>'path',200), v, left(coalesce(p->>'name',''),160),
    case when p->>'value' ~ '^-?[0-9]+(\.[0-9]+)?$' then (p->>'value')::double precision end,
    left(coalesce(p->>'source',''),20), left(coalesce(p->>'ref_host',''),80),
    left(coalesce(p->>'utm_source',''),60), left(coalesce(p->>'utm_medium',''),60), left(coalesce(p->>'utm_campaign',''),60),
    left(coalesce(p->>'device',''),12), left(coalesce(p->>'os',''),20), left(coalesce(p->>'browser',''),24),
    left(coalesce(p->>'screen',''),12), left(coalesce(p->>'lang',''),12), left(coalesce(p->>'country',''),4), left(coalesce(p->>'city',''),60),
    left(coalesce(p->>'model',''),40), left(coalesce(p->>'os_version',''),24));

  if random() < 0.002 then delete from public.analytics_events where ts < now() - interval '180 days'; end if;
end $$;

create or replace function public.analytics_devices(p_from timestamptz, p_to timestamptz) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare result jsonb;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  with v as (select visitor, model, os_version, device from public.analytics_events where type = 'view' and ts >= p_from and ts < p_to)
  select jsonb_build_object(
    'models', (select coalesce(jsonb_agg(x), '[]') from (select case when model = '' then 'نامشخص (' || device || ')' else model end as label, count(distinct visitor) as n from v group by 1 order by 2 desc limit 20) x),
    'versions', (select coalesce(jsonb_agg(x), '[]') from (select os_version as label, count(distinct visitor) as n from v where os_version <> '' group by 1 order by 2 desc limit 12) x)
  ) into result;
  return result;
end $$;

revoke all on function public.analytics_devices(timestamptz, timestamptz) from public;
grant execute on function public.analytics_devices(timestamptz, timestamptz) to authenticated;
