import type { WorldDefinition } from '../types';
import { AnthillView } from './AnthillView';
import { ANTHILL_ROSTER } from './roster';
import { ANTHILL_THEMES } from './themes';

/** The anthill — the colony world. Pro-gated; timer = dark→light tint. */
export const anthillWorld: WorldDefinition = {
  type: 'anthill',
  label: 'Anthill',
  glyph: '🐜',
  tagline: 'Wake a colony — the nest lights up as you move.',
  proOnly: true,
  inhabitants: ANTHILL_ROSTER,
  themes: ANTHILL_THEMES,
  View: AnthillView,
};
