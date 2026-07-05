-- Adds smart-timing settings to user_settings (PRO feature).
-- smart_timing      = remind based on REAL sitting (chrome.idle) instead of a fixed clock.
-- smart_sensitivity = how eager: 'gentle' | 'standard' | 'strict'.
-- Run this on your Supabase project (SQL Editor) after 0004_world_themes.sql.

alter table public.user_settings
  add column if not exists smart_timing boolean not null default false;

alter table public.user_settings
  add column if not exists smart_sensitivity text not null default 'standard'
  check (smart_sensitivity in ('gentle', 'standard', 'strict'));
