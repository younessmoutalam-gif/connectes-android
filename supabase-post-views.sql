-- Connectés unique view counts for posts and videos
-- Run once in Supabase SQL Editor for project xeqdejcbxdnxxzkdfytx.

create table if not exists public.post_views (
  post_id uuid not null references public.posts(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  viewed_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

alter table public.post_views enable row level security;

drop policy if exists "post views read counts" on public.post_views;
create policy "post views read counts"
on public.post_views for select to authenticated
using (true);

drop policy if exists "post views insert own" on public.post_views;
create policy "post views insert own"
on public.post_views for insert to authenticated
with check (user_id = auth.uid());

grant select, insert on public.post_views to authenticated;
