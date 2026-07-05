import type { WorldTheme } from '../types';

/**
 * The GARDEN's 5 biomes — each a real KIND of garden (meadow → rose garden →
 * cottage → zen → tropical greenhouse). Pure data; GardenView repaints from
 * `palette` via CSS custom properties and never hardcodes a theme.
 *
 * Palette mapping for a garden (renderer-agnostic names reused):
 *   bgTop/bgMid = SKY gradient · bgBottom = far meadow · tint = ambient air
 *   ray = sunlight · bubble = pollen/petal motes · decorA/decorB = foliage/grass
 *   floor = soil/earth band.
 *
 * Each biome is its OWN complete collection of 24 plants (roster.ts). You unlock
 * the NEXT biome by completing `unlockAtPct` % of the PREVIOUS biome — cascading:
 * meadow → rose(70%) → cottage(72%) → zen(75%) → tropical(78%). Biomes 2-5 are
 * Pro-gated AND the whole Garden world is Pro (Aquarium stays the free world).
 */
export const GARDEN_THEMES: WorldTheme[] = [
  {
    id: 'garden-meadow',
    label: 'Wild Meadow',
    tagline: 'A sunny field of daisies and clover.',
    glyph: '🌼',
    unlockAtPct: 0,
    palette: {
      bgTop: '#7EC8E3', // bright day sky
      bgMid: '#A8DCF0',
      bgBottom: '#3F7A33', // far green field
      tint: '167,220,240',
      ray: '255,243,191',
      bubble: '255,255,255',
      decorA: ['#2F6B33', '#6FCF67'], // grass blades
      decorB: ['#4D7C0F', '#A3E635'], // tall grass
      floor: '#274D1C',
    },
  },
  {
    id: 'garden-rose',
    label: 'Rose Garden',
    tagline: 'Climbing roses over a soft pink dusk.',
    glyph: '🌹',
    unlockAtPct: 70,
    proOnly: true,
    palette: {
      bgTop: '#F4B6C8', // rosy sky
      bgMid: '#F8D3DE',
      bgBottom: '#3A5A2E',
      tint: '244,182,200',
      ray: '255,225,235',
      bubble: '255,228,240',
      decorA: ['#15803D', '#34D399'], // hedge green
      decorB: ['#9F1239', '#FB7185'], // rose canes
      floor: '#2E4A22',
    },
  },
  {
    id: 'garden-cottage',
    label: 'Cottage Garden',
    tagline: 'A warm, overflowing flowerbed by the fence.',
    glyph: '🏡',
    unlockAtPct: 72,
    proOnly: true,
    palette: {
      bgTop: '#FBD38D', // golden afternoon
      bgMid: '#FDE9C8',
      bgBottom: '#41662C',
      tint: '251,211,141',
      ray: '255,236,179',
      bubble: '255,244,214',
      decorA: ['#3F6212', '#84CC16'], // sage foliage
      decorB: ['#7C3AED', '#A78BFA'], // lavender spikes
      floor: '#33501F',
    },
  },
  {
    id: 'garden-zen',
    label: 'Zen Garden',
    tagline: 'Raked sand, mossy stones, cherry petals.',
    glyph: '🍵',
    unlockAtPct: 75,
    proOnly: true,
    palette: {
      bgTop: '#C7B8E0', // twilight lilac
      bgMid: '#E3D9F0',
      bgBottom: '#8C8270', // sand
      tint: '199,184,224',
      ray: '255,240,245',
      bubble: '252,231,243',
      decorA: ['#4D7C0F', '#A3E635'], // moss
      decorB: ['#BE185D', '#F9A8D4'], // cherry blossom
      floor: '#6E6552', // raked sand floor
    },
  },
  {
    id: 'garden-tropical',
    label: 'Tropical Greenhouse',
    tagline: 'Glass panes, giant leaves, neon orchids.',
    glyph: '🌴',
    unlockAtPct: 78,
    proOnly: true,
    palette: {
      bgTop: '#0F766E', // humid teal glasshouse
      bgMid: '#115E59',
      bgBottom: '#14532D',
      tint: '16,185,129',
      ray: '190,242,100',
      bubble: '167,243,208',
      decorA: ['#047857', '#34D399'], // jungle fronds
      decorB: ['#A21CAF', '#E879F9'], // exotic bloom
      floor: '#0B3B23',
    },
  },
];
