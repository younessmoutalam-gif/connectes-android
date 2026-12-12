-- Connectés admin moderation and personal post hiding
-- Apply once in Supabase SQL Editor for project xeqdejcbxdnxxzkdfytx.

create table if not exists public.connectes_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

insert into public.connectes_admins(user_id)
values ('50272662-bbde-4143-8001-855314c0377f'::uuid)
on conflict (user_id) do nothing;

alter table public.connectes_admins enable row level security;
revoke all on public.connectes_admins from anon, authenticated;

create or replace function public.is_connectes_admin()
returns boolean
language sql
stable
security definer
set search_path = public, auth
as $$
  select exists (
    select 1 from public.connectes_admins
    where user_id = auth.uid()
  );
$$;

revoke all on function public.is_connectes_admin() from public;
grant execute on function public.is_connectes_admin() to authenticated;

create table if not exists public.hidden_posts (
  user_id uuid not null references auth.users(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, post_id)
);

alter table public.hidden_posts enable row level security;

drop policy if exists "hidden posts read own" on public.hidden_posts;
create policy "hidden posts read own"
on public.hidden_posts for select to authenticated
using (user_id = auth.uid());

drop policy if exists "hidden posts insert own" on public.hidden_posts;
create policy "hidden posts insert own"
on public.hidden_posts for insert to authenticated
with check (user_id = auth.uid());

drop policy if exists "hidden posts delete own" on public.hidden_posts;
create policy "hidden posts delete own"
on public.hidden_posts for delete to authenticated
using (user_id = auth.uid());

grant select, insert, delete on public.hidden_posts to authenticated;

-- The existing confirmed policy was "posts delete own".
-- Replace it with owner OR the verified admin; no other DELETE policy
-- on public.posts was present in the policy inspection.
drop policy if exists "posts delete own" on public.posts;
create policy "posts delete own"
on public.posts for delete to authenticated
using (owner_id = auth.uid() or public.is_connectes_admin());

-- Keep the existing "connectes delete own media" policy for normal users.
-- This additional policy grants storage deletion only to the verified admin.
drop policy if exists "connectes admin delete media" on storage.objects;
create policy "connectes admin delete media"
on storage.objects for delete to authenticated
using (bucket_id = 'connectes-media' and public.is_connectes_admin());
