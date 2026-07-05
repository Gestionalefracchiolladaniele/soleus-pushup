import type { WorldDefinition } from '../types';
import { AquariumView } from './AquariumView';
import { AQUARIUM_ROSTER } from './roster';
import { AQUARIUM_THEMES } from './themes';

/** The aquarium — first instance of the abstract World concept. */
export const aquariumWorld: WorldDefinition = {
  type: 'aquarium',
  label: 'Aquarium',
  glyph: '🐠',
  inhabitants: AQUARIUM_ROSTER,
  themes: AQUARIUM_THEMES,
  View: AquariumView,
};
