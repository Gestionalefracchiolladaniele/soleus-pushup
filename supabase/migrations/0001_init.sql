-- SoleUp — initial schema. RLS "own data" on every table.
-- Run this on your Supabase project before real auth/sessions work
-- (guest preview doesn't need it — data lives locally).

-- ─── users ───────────────────────────────────────────────────────────────────
create table if not exists public.users (
  id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  name text,
  subscription_status text not null default 'free' check (subscription_status in ('free', 'pro')),
  premium_expires_at timestamptz,
  disclaimer_accepted boolean not null default false,
  created_at timestamptz not null default now()
);

-- ─── sessions ────────────────────────────────────────────────────────────────
-- completed = true  → the guided timer ran to the end ("Done")
-- completed = false → the user skipped (tracked, never punished hard)
create table if not exists public.sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.users (id) on delete cascade,
  duration integer not null,            -- seconds
  completed boolean not null default true,
  world text not null default 'aquarium',
  created_at timestamptz not null default now()
);
create index if not exists sessions_user_created_idx on public.sessions (user_id, created_at);

-- ─── user_settings ───────────────────────────────────────────────────────────
create table if not exists public.user_settings (
  user_id uuid primary key references public.users (id) on delete cascade,
  interval_minutes integer not null default 45,
  session_seconds integer not null default 60,
  work_start text not null default '09:00',
  work_end text not null default '18:00',
  notifications_enabled boolean not null default true,
  active_world text not null default 'aquarium',
  reminder_mode text not null default 'notification' check (reminder_mode in ('notification', 'window'))
);

-- ─── worlds_state ────────────────────────────────────────────────────────────
create table if not exists public.worlds_state (
  user_id uuid not null references public.users (id) on delete cascade,
  world text not null default 'aquarium',
  clarity real not null default 0.5,
  inhabitants jsonb not null default '[]'::jsonb,
  name text,
  nicknames jsonb not null default '{}'::jsonb,
  show_in_tank jsonb not null default '{}'::jsonb,
  active_theme text,
  primary key (user_id, world)
);

-- ─── Row Level Security ──────────────────────────────────────────────────────
alter table public.users enable row level security;
alter table public.sessions enable row level security;
alter table public.user_settings enable row level security;
alter table public.worlds_state enable row level security;

-- users: a user can read/update only their own row
create policy "users_select_own" on public.users for select using (auth.uid() = id);
create policy "users_update_own" on public.users for update using (auth.uid() = id);

-- sessions
create policy "sessions_select_own" on public.sessions for select using (auth.uid() = user_id);
create policy "sessions_insert_own" on public.sessions for insert with check (auth.uid() = user_id);
create policy "sessions_delete_own" on public.sessions for delete using (auth.uid() = user_id);

-- user_settings
create policy "settings_select_own" on public.user_settings for select using (auth.uid() = user_id);
create policy "settings_insert_own" on public.user_settings for insert with check (auth.uid() = user_id);
create policy "settings_update_own" on public.user_settings for update using (auth.uid() = user_id);

-- worlds_state
create policy "worlds_select_own" on public.worlds_state for select using (auth.uid() = user_id);
create policy "worlds_insert_own" on public.worlds_state for insert with check (auth.uid() = user_id);
create policy "worlds_update_own" on public.worlds_state for update using (auth.uid() = user_id);

-- ─── Auto-provision rows on signup ───────────────────────────────────────────
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.users (id, email, name)
  values (new.id, new.email, coalesce(new.raw_user_meta_data ->> 'name', null));

  insert into public.user_settings (user_id) values (new.id);

  insert into public.worlds_state (user_id, world) values (new.id, 'aquarium');

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();
