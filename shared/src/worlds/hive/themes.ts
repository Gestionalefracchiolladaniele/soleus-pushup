import type { WorldTheme } from '../types';

/**
 * The HIVE's 5 biomes — each a real BEE SPECIES (Honeybee → Bumblebee → Mason →
 * Stingless → Honey Vault). Pure data; HiveView repaints from `palette` via CSS
 * custom properties and never hardcodes a theme.
 *
 * Palette mapping for a comb interior (renderer-agnostic names reused):
 *   bgTop/bgMid = comb wall · bgBottom = deep hive · tint = ambient warmth
 *   ray = light through wax · bubble = pollen mote · decorA = comb cell wall /
 *   decorB = honey · floor = hive floor.
 *
 * Each biome = its OWN complete collection of 24. Unlock the NEXT biome by
 * completing `unlockAtPct` % of the PREVIOUS one. Biomes 2-5 Pro-gated; the whole
 * Hive world is Pro (Aquarium stays free).
 */
export const HIVE_THEMES: WorldTheme[] = [
  {
    id: 'hive-honeybee',
    label: 'Honeybee',
    tagline: 'The golden workers of the comb.',
    glyph: '🐝',
    unlockAtPct: 0,
    palette: {
      bgTop: '#5A3A10',
      bgMid: '#4A2E0A',
      bgBottom: '#2E1C06',
      tint: '217,119,6',
      ray: '253,224,107',
      bubble: '254,240,138',
      decorA: ['#3A2A0E', '#5C3D12'], // cell wall
      decorB: ['#F59E0B', '#FBBF24'], // honey
      floor: '#241404',
    },
  },
  {
    id: 'hive-bumblebee',
    label: 'Bumblebee',
    tagline: 'A cosy, fuzzy nest in the grass.',
    glyph: '🐝',
    unlockAtPct: 70,
    proOnly: true,
    palette: {
      bgTop: '#4A4326',
      bgMid: '#33301A',
      bgBottom: '#1E1C10',
      tint: '74,67,38',
      ray: '254,240,138',
      bubble: '250,204,21',
      decorA: ['#3A3318', '#6B5A3C'],
      decorB: ['#CA8A04', '#FACC15'], // pollen pot honey
      floor: '#161410',
    },
  },
  {
    id: 'hive-mason',
    label: 'Mason Bee',
    tagline: 'Solitary cells of mud and metallic sheen.',
    glyph: '🛠️',
    unlockAtPct: 72,
    proOnly: true,
    palette: {
      bgTop: '#3A2E22',
      bgMid: '#2A2018',
      bgBottom: '#16100C',
      tint: '14,116,144',
      ray: '34,211,238',
      bubble: '167,243,208',
      decorA: ['#4A3A2A', '#6B5240'], // clay tube
      decorB: ['#0E7490', '#22D3EE'], // metallic sheen
      floor: '#120C08',
    },
  },
  {
    id: 'hive-stingless',
    label: 'Stingless Bee',
    tagline: 'Tropical honey in tiny resin pots.',
    glyph: '🍯',
    unlockAtPct: 75,
    proOnly: true,
    palette: {
      bgTop: '#3A3A18',
      bgMid: '#2A2E12',
      bgBottom: '#161A0A',
      tint: '77,124,15',
      ray: '253,224,71',
      bubble: '190,242,100',
      decorA: ['#3A4A1C', '#5C7330'], // resin
      decorB: ['#CA8A04', '#FDE047'], // pale honey pot
      floor: '#101206',
    },
  },
  {
    id: 'hive-vault',
    label: 'Honey Vault',
    tagline: 'The royal storehouse, glowing gold.',
    glyph: '👑',
    unlockAtPct: 78,
    proOnly: true,
    palette: {
      bgTop: '#6B4310',
      bgMid: '#4A2E0A',
      bgBottom: '#2E1C06',
      tint: '245,158,11',
      ray: '254,249,195',
      bubble: '253,230,138',
      decorA: ['#5C3D12', '#92400E'],
      decorB: ['#FACC15', '#FEF9C3'], // luminous honey
      floor: '#241404',
    },
  },
];
