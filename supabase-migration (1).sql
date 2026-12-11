-- Connectés: schema complet pour un projet Supabase neuf.
-- À exécuter une seule fois dans SQL Editor du projet Connectés.

create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Connectés',
  bio text not null default '',
  avatar_url text,
  phone text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Keep the profile migration safe when the profiles table already exists.
alter table public.profiles add column if not exists phone text;

create table if not exists public.posts (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  body text not null default '',
  photo_url text,
  created_at timestamptz not null default now()
);

create table if not exists public.likes (
  owner_id uuid not null references auth.users(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(owner_id, post_id)
);

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  post_id uuid not null references public.posts(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.follows (
  owner_id uuid not null references auth.users(id) on delete cascade,
  followed_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(owner_id, followed_id),
  check(owner_id <> followed_id)
);

create table if not exists public.private_messages (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  recipient_id uuid not null references auth.users(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now(),
  check(owner_id <> recipient_id)
);

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  activity_kind text not null,
  post_id uuid references public.posts(id) on delete cascade,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists posts_created_at_idx on public.posts(created_at desc);
create index if not exists posts_owner_id_idx on public.posts(owner_id);
create index if not exists comments_post_id_idx on public.comments(post_id);
create index if not exists messages_owner_created_idx on public.private_messages(owner_id, created_at desc);
create index if not exists messages_recipient_created_idx on public.private_messages(recipient_id, created_at desc);
create index if not exists notifications_owner_created_idx on public.notifications(owner_id, created_at desc);

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.likes enable row level security;
alter table public.comments enable row level security;
alter table public.follows enable row level security;
alter table public.private_messages enable row level security;
alter table public.notifications enable row level security;

do $$ begin
  create policy "profiles readable by authenticated" on public.profiles for select to authenticated using (true);
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "profiles insert own" on public.profiles for insert to authenticated with check (id = auth.uid());
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "profiles update own" on public.profiles for update to authenticated using (id = auth.uid()) with check (id = auth.uid());
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "posts readable by authenticated" on public.posts for select to authenticated using (true);
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "posts insert own" on public.posts for insert to authenticated with check (owner_id = auth.uid());
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "posts update own" on public.posts for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "posts delete own" on public.posts for delete to authenticated using (owner_id = auth.uid());
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "likes readable by authenticated" on public.likes for select to authenticated using (true);
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "likes insert own" on public.likes for insert to authenticated with check (owner_id = auth.uid());
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "likes delete own" on public.likes for delete to authenticated using (owner_id = auth.uid());
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "comments readable by authenticated" on public.comments for select to authenticated using (true);
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "comments insert own" on public.comments for insert to authenticated with check (owner_id = auth.uid());
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "comments delete own" on public.comments for delete to authenticated using (owner_id = auth.uid());
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "follows readable by authenticated" on public.follows for select to authenticated using (true);
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "follows insert own" on public.follows for insert to authenticated with check (owner_id = auth.uid());
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "follows delete own" on public.follows for delete to authenticated using (owner_id = auth.uid());
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "messages readable by participants" on public.private_messages for select to authenticated using (owner_id = auth.uid() or recipient_id = auth.uid());
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "messages insert sender" on public.private_messages for insert to authenticated with check (owner_id = auth.uid());
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "messages delete by participants" on public.private_messages for delete to authenticated using (owner_id = auth.uid() or recipient_id = auth.uid());
exception when duplicate_object then null; end $$;

do $$ begin
  create policy "notifications read own" on public.notifications for select to authenticated using (owner_id = auth.uid());
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "notifications update own" on public.notifications for update to authenticated using (owner_id = auth.uid()) with check (owner_id = auth.uid());
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "notifications delete own" on public.notifications for delete to authenticated using (owner_id = auth.uid());
exception when duplicate_object then null; end $$;

-- Private media bucket and per-user folder policies.
insert into storage.buckets(id, name, public, file_size_limit)
values ('connectes-media', 'connectes-media', false, 52428800)
on conflict (id) do update set public = false, file_size_limit = 52428800;

do $$ begin
  create policy "connectes upload own media" on storage.objects for insert to authenticated
    with check (bucket_id = 'connectes-media' and (storage.foldername(name))[1] = auth.uid()::text);
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "connectes read media" on storage.objects for select to authenticated
    using (bucket_id = 'connectes-media');
exception when duplicate_object then null; end $$;
do $$ begin
  create policy "connectes delete own media" on storage.objects for delete to authenticated
    using (bucket_id = 'connectes-media' and (storage.foldername(name))[1] = auth.uid()::text);
exception when duplicate_object then null; end $$;

-- RPC: resolve recipient by email without exposing the auth.users table.
create or replace function public.send_private_message(recipient_email text, message_body text)
returns boolean language plpgsql security definer set search_path = public, auth as $$
declare recipient_user uuid;
begin
  if auth.uid() is null then raise exception 'يجب تسجيل الدخول أولاً'; end if;
  if recipient_email is null or length(trim(recipient_email)) = 0 then raise exception 'أدخل بريد المستلم'; end if;
  if message_body is null or length(trim(message_body)) = 0 then raise exception 'اكتب نص الرسالة'; end if;
  if length(message_body) > 5000 then raise exception 'الرسالة طويلة جداً'; end if;
  select id into recipient_user from auth.users where lower(email) = lower(trim(recipient_email)) limit 1;
  if recipient_user is null then raise exception 'لم يتم العثور على حساب بهذا البريد الإلكتروني'; end if;
  if recipient_user = auth.uid() then raise exception 'لا يمكنك مراسلة نفسك'; end if;
  insert into public.private_messages(owner_id, recipient_id, body) values(auth.uid(), recipient_user, trim(message_body));
  return true;
end; $$;
grant execute on function public.send_private_message(text, text) to authenticated;

-- Generate activity notifications.
create or replace function public.connectes_notify_activity()
returns trigger language plpgsql security definer set search_path = public as $$
declare target_user uuid; actor uuid; kind text; post_ref uuid;
begin
  actor := new.owner_id;
  if tg_table_name = 'follows' then target_user := new.followed_id; kind := 'بدأ شخص بمتابعتك'; post_ref := null;
  elsif tg_table_name = 'likes' then select owner_id into target_user from public.posts where id = new.post_id; kind := 'أعجب شخص بمنشورك'; post_ref := new.post_id;
  elsif tg_table_name = 'comments' then select owner_id into target_user from public.posts where id = new.post_id; kind := 'علّق شخص على منشورك'; post_ref := new.post_id;
  else return new; end if;
  if target_user is not null and target_user <> actor then
    insert into public.notifications(owner_id, actor_id, activity_kind, post_id, is_read) values(target_user, actor, kind, post_ref, false);
  end if;
  return new;
end; $$;

drop trigger if exists connectes_notify_follow on public.follows;
create trigger connectes_notify_follow after insert on public.follows for each row execute function public.connectes_notify_activity();
drop trigger if exists connectes_notify_like on public.likes;
create trigger connectes_notify_like after insert on public.likes for each row execute function public.connectes_notify_activity();
drop trigger if exists connectes_notify_comment on public.comments;
create trigger connectes_notify_comment after insert on public.comments for each row execute function public.connectes_notify_activity();

create or replace function public.connectes_notify_message()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.notifications(owner_id, actor_id, activity_kind, post_id, is_read)
  values(new.recipient_id, new.owner_id, 'وصلتك رسالة جديدة', null, false);
  return new;
end; $$;
drop trigger if exists connectes_notify_private_message on public.private_messages;
create trigger connectes_notify_private_message after insert on public.private_messages for each row execute function public.connectes_notify_message();

-- Enable realtime for notification/message subscriptions used by the app.
do $$ begin alter publication supabase_realtime add table public.notifications; exception when duplicate_object then null; when undefined_object then null; end $$;
do $$ begin alter publication supabase_realtime add table public.private_messages; exception when duplicate_object then null; when undefined_object then null; end $$;

-- Explicit API privileges for signed-in application users.
grant usage on schema public to authenticated;
grant select, insert, update, delete on public.profiles to authenticated;
grant select, insert, update, delete on public.posts to authenticated;
grant select, insert, delete on public.likes to authenticated;
grant select, insert, delete on public.comments to authenticated;
grant select, insert, delete on public.follows to authenticated;
grant select, insert, delete on public.private_messages to authenticated;
grant select, update, delete on public.notifications to authenticated;
