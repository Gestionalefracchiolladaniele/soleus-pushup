-- Adds reminder_mode to user_settings.
-- 'notification' = silent system notification (click to open popup) — default.
-- 'window'       = auto-open a small exercise window at each interval.
-- Run this on your Supabase project (SQL Editor) after 0001_init.sql.

alter table public.user_settings
  add column if not exists reminder_mode text not null default 'notification'
  check (reminder_mode in ('notification', 'window'));
