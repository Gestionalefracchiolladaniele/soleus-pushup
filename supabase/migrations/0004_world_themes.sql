-- SoleUp — world biomes/themes.
-- Adds the user's chosen biome per world. Themes unlock by base-collection %;
-- this remembers which one is displayed (a user can switch back to an earlier
-- biome). null = the world's default theme. Per-world, so a future hive/anthill
-- remembers its own active biome independently.
alter table public.worlds_state
  add column if not exists active_theme text;
