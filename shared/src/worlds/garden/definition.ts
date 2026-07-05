import type { WorldDefinition } from '../types';
import { GardenView } from './GardenView';
import { GARDEN_ROSTER } from './roster';
import { GARDEN_THEMES } from './themes';

/** The garden — the plant world (flowers/trees only). Pro-gated; timer = sun arc. */
export const gardenWorld: WorldDefinition = {
  type: 'garden',
  label: 'Garden',
  glyph: '🌱',
  tagline: 'Grow a garden — the sun rises as you move.',
  proOnly: true,
  inhabitants: GARDEN_ROSTER,
  themes: GARDEN_THEMES,
  View: GardenView,
};
