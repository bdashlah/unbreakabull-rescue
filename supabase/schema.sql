create table if not exists public.dogs (id uuid primary key default gen_random_uuid(), name text not null, description text not null default '', age text, image_url text, available boolean not null default false);
alter table public.dogs enable row level security;
create policy "Public can read available dogs" on public.dogs for select to anon, authenticated using (available = true);
grant select on public.dogs to anon, authenticated;
