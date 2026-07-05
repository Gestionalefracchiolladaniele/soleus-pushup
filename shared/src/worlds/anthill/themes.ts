import type { WorldTheme } from '../types';

/**
 * The ANTHILL's 5 biomes — each a real ANT SPECIES (Black Garden → Leafcutter →
 * Fire → Carpenter → Army). Pure data; AnthillView repaints from `palette` via
 * CSS custom properties and never hardcodes a theme.
 *
 * Palette mapping for a cross-section nest (renderer-agnostic names reused):
 *   bgTop = surface/topsoil · bgMid/bgBottom = deep earth · tint = ambient soil
 *   ray = lit-tunnel warmth · bubble = dust mote · decorA/decorB = tunnel walls /
 *   chamber stroke · floor = nest floor.
 *
 * Each biome = its OWN complete collection of 24 inhabitants. Unlock the NEXT
 * biome by completing `unlockAtPct` % of the PREVIOUS one. Biomes 2-5 Pro-gated;
 * the whole Anthill world is Pro (Aquarium stays free).
 */
export const ANTHILL_THEMES: WorldTheme[] = [
  {
    id: 'ant-black',
    label: 'Black Garden Ant',
    tagline: 'The classic backyard colony.',
    glyph: '🐜',
    unlockAtPct: 0,
    palette: {
      bgTop: '#6B4A2A', // topsoil
      bgMid: '#3E2A16',
      bgBottom: '#241608',
      tint: '107,74,42',
      ray: '255,200,97',
      bubble: '214,184,140',
      decorA: ['#3A2A12', '#5C4326'], // tunnel wall
      decorB: ['#4A3318', '#6B4A2A'],
      floor: '#1C1208',
    },
  },
  {
    id: 'ant-leaf',
    label: 'Leafcutter',
    tagline: 'Farmers of an underground fungus.',
    glyph: '🍃',
    unlockAtPct: 70,
    proOnly: true,
    palette: {
      bgTop: '#4A5A2A',
      bgMid: '#33401C',
      bgBottom: '#1E2810',
      tint: '74,90,42',
      ray: '163,230,53',
      bubble: '200,210,150',
      decorA: ['#3A4A1C', '#5C7330'], // mossy tunnel
      decorB: ['#4D7C0F', '#84CC16'], // leaf
      floor: '#16210A',
    },
  },
  {
    id: 'ant-fire',
    label: 'Fire Ant',
    tagline: 'A fierce, coppery swarm.',
    glyph: '🔥',
    unlockAtPct: 72,
    proOnly: true,
    palette: {
      bgTop: '#7C2D12',
      bgMid: '#5A1F0C',
      bgBottom: '#3A1206',
      tint: '124,45,18',
      ray: '252,165,165',
      bubble: '253,186,116',
      decorA: ['#5A1F0C', '#9A3412'],
      decorB: ['#B91C1C', '#EF4444'], // ember vein
      floor: '#2A0C04',
    },
  },
  {
    id: 'ant-carpenter',
    label: 'Carpenter Ant',
    tagline: 'Carving galleries through old wood.',
    glyph: '🪵',
    unlockAtPct: 75,
    proOnly: true,
    palette: {
      bgTop: '#5C432A',
      bgMid: '#3F2E1A',
      bgBottom: '#241809',
      tint: '92,67,42',
      ray: '224,188,126',
      bubble: '196,160,106',
      decorA: ['#3F2E1A', '#6B4A33'], // wood grain
      decorB: ['#231609', '#5C432A'],
      floor: '#1A1006',
    },
  },
  {
    id: 'ant-army',
    label: 'Army Ant',
    tagline: 'A living bivouac on the march.',
    glyph: '⚔️',
    unlockAtPct: 78,
    proOnly: true,
    palette: {
      bgTop: '#2A211A',
      bgMid: '#1A140F',
      bgBottom: '#0C0805',
      tint: '42,33,26',
      ray: '251,191,36',
      bubble: '180,150,90',
      decorA: ['#1A140F', '#3A2E20'],
      decorB: ['#7C2D12', '#B45309'], // amber/blood vein
      floor: '#060403',
    },
  },
];
