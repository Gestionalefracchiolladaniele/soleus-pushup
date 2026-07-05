-- Per-inhabitant customisation for worlds_state:
--   nicknames    = { inhabitantId: "custom name" }
--   show_in_tank = { inhabitantId: true }  (show the name floating in the tank)
-- Run on your Supabase project (SQL Editor) after 0001_init.sql.

alter table public.worlds_state
  add column if not exists nicknames jsonb not null default '{}'::jsonb,
  add column if not exists show_in_tank jsonb not null default '{}'::jsonb;
