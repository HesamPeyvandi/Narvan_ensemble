-- آمار بازدید: بدون کوکی، بدون ذخیره‌ی IP. اجرای دوباره‌ی این فایل مشکلی ایجاد نمی‌کند.
create table if not exists public.analytics_events (
  id bigint generated always as identity primary key,
  ts timestamptz not null default now(),
  type text not null check (type in ('view','leave','click','vital','error','notfound')),
  path text not null,
  visitor text not null,           -- هش روزانه؛ فردا برای همان آدم عوض می‌شود
  name text not null default '',   -- برچسب کلیک، نام معیار سرعت، متن خطا یا درصد اسکرول
  value double precision,
  source text not null default '', ref_host text not null default '',
  utm_source text not null default '', utm_medium text not null default '', utm_campaign text not null default '',
  device text not null default '', os text not null default '', browser text not null default '',
  screen text not null default '', lang text not null default '', country text not null default '', city text not null default ''
);
create index if not exists analytics_events_ts on public.analytics_events (ts);
create index if not exists analytics_events_visitor on public.analytics_events (visitor, ts);
create table if not exists public.analytics_live (visitor text primary key, path text not null, seen timestamptz not null default now());
create table if not exists public.analytics_salt (day date primary key, salt text not null, events int not null default 0);

-- دسترسی مستقیم به جدول‌ها برای هیچ‌کس؛ فقط از طریق دو تابع زیر
alter table public.analytics_events enable row level security;
alter table public.analytics_live enable row level security;
alter table public.analytics_salt enable row level security;
revoke all on public.analytics_events, public.analytics_live, public.analytics_salt from anon, authenticated;

create or replace function public.track(p jsonb, p_ip text, p_ua text) returns void
language plpgsql security definer set search_path = '' as $$
declare
  today date := (now() at time zone 'Asia/Tehran')::date;
  s text; v text; t text := p->>'type'; n int;
begin
  if t is null or t not in ('view','leave','click','vital','error','notfound','ping') then return; end if;
  if coalesce(p->>'path','') !~ '^/' then return; end if;
  insert into public.analytics_salt(day, salt) values (today, gen_random_uuid()::text) on conflict (day) do nothing;
  delete from public.analytics_salt where day < today - 1;  -- با حذف نمک، هش‌های قدیمی قابل‌بازسازی نیستند
  select salt into s from public.analytics_salt where day = today;
  v := left(encode(sha256(convert_to(s || '|' || coalesce(p_ip,'') || '|' || coalesce(p_ua,''), 'UTF8')), 'hex'), 20);

  insert into public.analytics_live(visitor, path) values (v, left(p->>'path', 200))
    on conflict (visitor) do update set path = excluded.path, seen = now();
  delete from public.analytics_live where seen < now() - interval '10 minutes';
  if t = 'ping' then return; end if;

  -- سقف‌ها در برابر سوءاستفاده: هر بازدیدکننده در ۱۰ دقیقه و کل سایت در هر روز
  select count(*) into n from public.analytics_events where visitor = v and ts > now() - interval '10 minutes';
  if n >= 150 then return; end if;
  update public.analytics_salt set events = events + 1 where day = today returning events into n;
  if n > 30000 then return; end if;

  insert into public.analytics_events(type, path, visitor, name, value, source, ref_host, utm_source, utm_medium, utm_campaign, device, os, browser, screen, lang, country, city)
  values (t, left(p->>'path',200), v, left(coalesce(p->>'name',''),160),
    case when p->>'value' ~ '^-?[0-9]+(\.[0-9]+)?$' then (p->>'value')::double precision end,
    left(coalesce(p->>'source',''),20), left(coalesce(p->>'ref_host',''),80),
    left(coalesce(p->>'utm_source',''),60), left(coalesce(p->>'utm_medium',''),60), left(coalesce(p->>'utm_campaign',''),60),
    left(coalesce(p->>'device',''),12), left(coalesce(p->>'os',''),20), left(coalesce(p->>'browser',''),24),
    left(coalesce(p->>'screen',''),12), left(coalesce(p->>'lang',''),12), left(coalesce(p->>'country',''),4), left(coalesce(p->>'city',''),60));

  if random() < 0.002 then delete from public.analytics_events where ts < now() - interval '180 days'; end if;
end $$;

create or replace function public.analytics_report(p_from timestamptz, p_to timestamptz) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
declare result jsonb;
begin
  if not public.is_admin() then raise exception 'not allowed'; end if;
  with
  e as (select * from public.analytics_events where ts >= p_from - (p_to - p_from) and ts < p_to),
  -- نشست: رویدادهای یک بازدیدکننده تا وقتی فاصله‌شان کمتر از ۳۰ دقیقه باشد
  m as (select *, case when ts - lag(ts) over w > interval '30 minutes' or lag(ts) over w is null then 1 else 0 end as is_new
        from e where type in ('view','leave','click','notfound') window w as (partition by visitor order by ts, id)),
  ss as (select *, sum(is_new) over (partition by visitor order by ts, id) as sn from m),
  sessions as (
    select visitor, sn, min(ts) as started,
      count(*) filter (where type = 'view') as views,
      coalesce(sum(value) filter (where type = 'leave'), 0) as seconds,
      (array_agg(path order by ts, id) filter (where type = 'view')) as trail,
      (array_agg(source order by ts, id) filter (where type = 'view' and source <> ''))[1] as source,
      (array_agg(ref_host order by ts, id) filter (where type = 'view' and ref_host <> ''))[1] as ref_host,
      (array_agg(utm_source order by ts, id) filter (where type = 'view' and utm_source <> ''))[1] as utm_source,
      (array_agg(utm_medium order by ts, id) filter (where type = 'view' and utm_source <> ''))[1] as utm_medium,
      (array_agg(utm_campaign order by ts, id) filter (where type = 'view' and utm_source <> ''))[1] as utm_campaign
    from ss group by visitor, sn having count(*) filter (where type = 'view') > 0),
  totals as (
    select (started >= p_from) as cur, count(distinct visitor) as visitors, sum(views) as views, count(*) as sessions,
      round(avg(seconds)::numeric, 0) as seconds, round(100.0 * count(*) filter (where views = 1) / count(*), 0) as bounce
    from sessions group by 1),
  c as (select * from e where ts >= p_from),
  v as (select * from c where type = 'view'),
  cs as (select * from sessions where started >= p_from)
  select jsonb_build_object(
    'now', coalesce((select to_jsonb(t) - 'cur' from totals t where cur), '{}'::jsonb),
    'prev', coalesce((select to_jsonb(t) - 'cur' from totals t where not cur), '{}'::jsonb),
    'online', (select count(*) from public.analytics_live where seen > now() - interval '5 minutes'),
    'live', (select coalesce(jsonb_agg(x), '[]') from (select path as label, count(*) as n from public.analytics_live where seen > now() - interval '5 minutes' group by 1 order by 2 desc limit 8) x),
    'daily', (select coalesce(jsonb_agg(x order by x.day), '[]') from (select to_char(ts at time zone 'Asia/Tehran', 'YYYY-MM-DD') as day, count(*) as views, count(distinct visitor) as visitors from v group by 1) x),
    'hours', (select coalesce(jsonb_agg(x), '[]') from (select extract(dow from ts at time zone 'Asia/Tehran')::int as d, extract(hour from ts at time zone 'Asia/Tehran')::int as h, count(*) as n from v group by 1, 2) x),
    'sources', (select coalesce(jsonb_agg(x), '[]') from (select coalesce(source, 'direct') as label, count(*) as n from cs group by 1 order by 2 desc) x),
    'referrers', (select coalesce(jsonb_agg(x), '[]') from (select ref_host as label, count(*) as n from cs where ref_host is not null group by 1 order by 2 desc limit 10) x),
    'campaigns', (select coalesce(jsonb_agg(x), '[]') from (select utm_source as source, coalesce(utm_medium,'') as medium, coalesce(utm_campaign,'') as campaign, count(*) as n, sum(views) as views from cs where utm_source is not null group by 1,2,3 order by 4 desc limit 15) x),
    'device', (select coalesce(jsonb_agg(x), '[]') from (select device as label, count(distinct visitor) as n from v group by 1 order by 2 desc limit 8) x),
    'os', (select coalesce(jsonb_agg(x), '[]') from (select os as label, count(distinct visitor) as n from v group by 1 order by 2 desc limit 8) x),
    'browser', (select coalesce(jsonb_agg(x), '[]') from (select browser as label, count(distinct visitor) as n from v group by 1 order by 2 desc limit 8) x),
    'screen', (select coalesce(jsonb_agg(x), '[]') from (select screen as label, count(distinct visitor) as n from v where screen <> '' group by 1 order by 2 desc limit 8) x),
    'lang', (select coalesce(jsonb_agg(x), '[]') from (select lang as label, count(distinct visitor) as n from v where lang <> '' group by 1 order by 2 desc limit 8) x),
    'country', (select coalesce(jsonb_agg(x), '[]') from (select country as label, count(distinct visitor) as n from v where country <> '' group by 1 order by 2 desc limit 10) x),
    'city', (select coalesce(jsonb_agg(x), '[]') from (select city as label, country, count(distinct visitor) as n from v where city <> '' group by 1, 2 order by 3 desc limit 10) x),
    'pages', (select coalesce(jsonb_agg(x), '[]') from (
        select a.path, a.views, a.visitors, l.seconds, l.scroll from
          (select path, count(*) as views, count(distinct visitor) as visitors from v group by 1) a
          left join (select path, round(avg(value)::numeric, 0) as seconds, round(avg(case when name ~ '^[0-9]+$' then name::int end), 0) as scroll from c where type = 'leave' group by 1) l using (path)
        order by a.views desc limit 50) x),
    'entry', (select coalesce(jsonb_agg(x), '[]') from (select trail[1] as label, count(*) as n from cs group by 1 order by 2 desc limit 8) x),
    'exit', (select coalesce(jsonb_agg(x), '[]') from (select trail[array_upper(trail,1)] as label, count(*) as n from cs group by 1 order by 2 desc limit 8) x),
    'trails', (select coalesce(jsonb_agg(x), '[]') from (select trail[1:5] as steps, count(*) as n from cs where array_length(trail,1) > 1 group by 1 order by 2 desc limit 8) x),
    'clicks', (select coalesce(jsonb_agg(x), '[]') from (select name as label, count(*) as n from c where type = 'click' group by 1 order by 2 desc limit 20) x),
    'vitals', (select coalesce(jsonb_agg(x), '[]') from (select name, device, percentile_cont(0.75) within group (order by value) as p75, count(*) as n from c where type = 'vital' and value is not null group by 1, 2) x),
    'errors', (select coalesce(jsonb_agg(x), '[]') from (select name as label, path, count(*) as n, max(ts) as last from c where type = 'error' group by 1, 2 order by 3 desc limit 10) x),
    'notfound', (select coalesce(jsonb_agg(x), '[]') from (select path as label, count(*) as n from c where type = 'notfound' group by 1 order by 2 desc limit 10) x)
  ) into result;
  return result;
end $$;

revoke all on function public.track(jsonb, text, text), public.analytics_report(timestamptz, timestamptz) from public;
grant execute on function public.track(jsonb, text, text) to anon, authenticated;
grant execute on function public.analytics_report(timestamptz, timestamptz) to authenticated;
