-- محدودیت تلاش ورود: بعد از ۵ رمز اشتباه از یک IP، ۱۵ دقیقه ورود مسدود می‌شود
create table if not exists public.login_attempts (id bigserial primary key, ip text not null, created_at timestamptz not null default now());
create index if not exists login_attempts_ip_idx on public.login_attempts (ip, created_at desc);
alter table public.login_attempts enable row level security;
revoke all on public.login_attempts from anon, authenticated;

create or replace function public.login_blocked(p_ip text) returns boolean language sql security definer set search_path = '' as
$$ select count(*) >= 5 from public.login_attempts where ip = left(p_ip, 64) and created_at > now() - interval '15 minutes' $$;

-- سقف کلی ردیف‌ها جلوی پر شدن دیتابیس با درخواست مستقیم را می‌گیرد
create or replace function public.login_failed(p_ip text) returns void language plpgsql security definer set search_path = '' as
$$
begin
  delete from public.login_attempts where created_at < now() - interval '1 day';
  if (select count(*) from public.login_attempts where created_at > now() - interval '15 minutes') < 2000 then
    insert into public.login_attempts (ip) values (left(p_ip, 64));
  end if;
end
$$;

revoke all on function public.login_blocked(text), public.login_failed(text) from public;
grant execute on function public.login_blocked(text), public.login_failed(text) to anon, authenticated;
