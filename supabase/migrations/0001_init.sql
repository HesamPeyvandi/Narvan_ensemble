create table public.admins (user_id uuid primary key references auth.users(id) on delete cascade);

create function public.is_admin() returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.admins where user_id = auth.uid()) $$;

create table public.members (
  id uuid primary key default gen_random_uuid(),
  full_name text not null, instrument text not null default '', role_title text not null default '',
  bio text not null default '', extra text not null default '', photo_path text,
  sort_order int not null default 0, is_featured boolean not null default false,
  is_published boolean not null default false, created_at timestamptz not null default now()
);
create table public.performance_categories (id uuid primary key default gen_random_uuid(), name text not null unique);
create table public.performances (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9-]+$'),
  title text not null, performed_on date not null, venue text not null default '', city text not null default '',
  description text not null default '', extra text not null default '', poster_path text,
  category_id uuid references public.performance_categories(id) on delete set null,
  is_featured boolean not null default false, is_published boolean not null default false,
  created_at timestamptz not null default now()
);
create table public.media_categories (id uuid primary key default gen_random_uuid(), name text not null unique);
create table public.media_items (
  id uuid primary key default gen_random_uuid(),
  performance_id uuid references public.performances(id) on delete cascade,
  category_id uuid references public.media_categories(id) on delete restrict,
  kind text not null check (kind in ('photo','video_link')),
  storage_path text, external_url text,
  caption text not null default '', description text not null default '',
  sort_order int not null default 0, created_at timestamptz not null default now(),
  check (performance_id is not null or category_id is not null),
  check ((kind = 'photo' and storage_path is not null and external_url is null)
      or (kind = 'video_link' and external_url ~ '^https://' and storage_path is null))
);
create index on public.media_items (performance_id, sort_order);
create table public.home_sections (
  key text primary key, sort_order int not null default 0,
  is_visible boolean not null default true, content jsonb not null default '{}'
);
create table public.site_settings (id boolean primary key default true check (id), data jsonb not null default '{}');

do $$
declare t text;
begin
  foreach t in array array['admins','members','performance_categories','performances','media_categories','media_items','home_sections','site_settings'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('revoke all on public.%I from anon, authenticated', t);
    if t <> 'admins' then
      execute format('grant select on public.%I to anon, authenticated', t);
      execute format('grant insert, update, delete on public.%I to authenticated', t);
      execute format('create policy admin_all on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
    end if;
  end loop;
end $$;
grant select on public.admins to authenticated;
create policy own_row on public.admins for select to authenticated using (user_id = auth.uid());

create policy public_read on public.members for select using (is_published);
create policy public_read on public.performances for select using (is_published);
create policy public_read on public.media_items for select using (
  performance_id is null or exists (select 1 from public.performances p where p.id = performance_id and p.is_published));
create policy public_read on public.performance_categories for select using (true);
create policy public_read on public.media_categories for select using (true);
create policy public_read on public.home_sections for select using (is_visible);
create policy public_read on public.site_settings for select using (true);

insert into public.media_categories (name) values ('صحنه'), ('پشت صحنه'), ('تمرین'), ('پوستر'), ('عمومی گروه');
insert into public.site_settings (data) values ('{"title":"نارون"}');
insert into public.home_sections (key, sort_order, content) values
  ('hero', 1, '{"title":"نارون","slogan":"ریشه در سختی، شاخه در امید؛ همچو نارون"}'),
  ('intro', 2, '{}'), ('members', 3, '{}'), ('performances', 4, '{}'), ('sponsorship', 5, '{}'), ('contact', 6, '{}');

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 10485760, array['image/jpeg','image/png','image/webp']);
create policy media_admin on storage.objects for all to authenticated
  using (bucket_id = 'media' and public.is_admin()) with check (bucket_id = 'media' and public.is_admin());
