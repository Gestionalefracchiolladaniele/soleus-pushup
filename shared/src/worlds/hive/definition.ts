import type { WorldDefinition } from '../types';
import { HiveView } from './HiveView';
import { HIVE_ROSTER } from './roster';
import { HIVE_THEMES } from './themes';

/** The hive — the colony-of-bees world. Pro-gated; timer = honey fills the comb. */
export const hiveWorld: WorldDefinition = {
  type: 'hive',
  label: 'Hive',
  glyph: '🐝',
  tagline: 'Fill the comb — honey pours in as you move.',
  proOnly: true,
  inhabitants: HIVE_ROSTER,
  themes: HIVE_THEMES,
  View: HiveView,
};
