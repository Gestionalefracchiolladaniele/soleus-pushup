import type { WorldTheme } from '../types';

/**
 * The aquarium's 5 biomes — each a BOLD, distinct world (background, water tint,
 * light, decor). Swapping biome transforms the whole tank. Pure data; AquariumView
 * repaints from `palette` via CSS custom properties and never hardcodes a theme.
 *
 * Each biome is its OWN complete collection of 24 inhabitants (roster.ts). You
 * unlock the NEXT biome by completing `unlockAtPct` % of the PREVIOUS biome —
 * cascading: home → reef(70%) → kelp(72%) → frozen(75%) → abyss(78%).
 * Biomes 2-5 are Pro-gated (biomi extra = Pro, da roadmap).
 *
 * A future Hive/Anthill world ships its own themes[] the same way.
 */
export const AQUARIUM_THEMES: WorldTheme[] = [
  {
    id: 'home',
    label: 'Home Tank',
    tagline: 'Your cosy desk aquarium.',
    glyph: '🐠',
    unlockAtPct: 0,
    palette: {
      bgTop: '#0D2A38',
      bgMid: '#0A1E2A',
      bgBottom: '#06141D',
      tint: '45,212,191', // teal
      ray: '94,234,212',
      bubble: '94,234,212',
      decorA: ['#0D9488', '#2DD4BF'],
      decorB: ['#0E7490', '#22D3EE'],
      floor: '#06121A',
    },
  },
  {
    id: 'reef',
    label: 'Tropical Reef',
    tagline: 'Electric coral water bursting with colour.',
    glyph: '🐡',
    unlockAtPct: 70,
    proOnly: true,
    palette: {
      // bright caribbean: vivid teal-cyan water + neon coral/pink decor
      bgTop: '#0C5C6E',
      bgMid: '#0A4150',
      bgBottom: '#0B2A35',
      tint: '34,211,238', // cyan
      ray: '165,243,252',
      bubble: '207,250,254',
      decorA: ['#F97316', '#FDE047'], // coral → sunflower
      decorB: ['#DB2777', '#FB7185'], // hot pink anemone
      floor: '#13404A',
    },
  },
  {
    id: 'kelp',
    label: 'Kelp Forest',
    tagline: 'Sun shafts through towering green kelp.',
    glyph: '🌿',
    unlockAtPct: 72,
    proOnly: true,
    palette: {
      // deep emerald forest — a totally different colour family
      bgTop: '#1A4D2E',
      bgMid: '#0E2F1C',
      bgBottom: '#06160D',
      tint: '74,222,128', // green
      ray: '217,249,157', // lime sunlight
      bubble: '187,247,208',
      decorA: ['#15803D', '#4ADE80'], // kelp blade
      decorB: ['#4D7C0F', '#A3E635'], // lime frond
      floor: '#0A1F11',
    },
  },
  {
    id: 'frozen',
    label: 'Frozen Sea',
    tagline: 'Pale light glinting beneath the ice.',
    glyph: '❄️',
    unlockAtPct: 75,
    proOnly: true,
    palette: {
      // bright, cold, almost white-blue — high key, very different from the rest
      bgTop: '#3B6E96',
      bgMid: '#2A5378',
      bgBottom: '#16304A',
      tint: '186,230,253', // ice blue
      ray: '240,249,255', // white light
      bubble: '255,255,255',
      decorA: ['#7DD3FC', '#F0F9FF'], // ice crystal
      decorB: ['#A5B4FC', '#E0E7FF'], // frost violet
      floor: '#1E3C58',
    },
  },
  {
    id: 'abyss',
    label: 'Deep Abyss',
    tagline: 'Glowing creatures in the crushing dark.',
    glyph: '🪼',
    unlockAtPct: 78,
    proOnly: true,
    palette: {
      // near-black with neon bioluminescent magenta/cyan/violet — the endgame look
      bgTop: '#0E0B30',
      bgMid: '#070518',
      bgBottom: '#01030A',
      tint: '192,132,252', // violet glow
      ray: '232,121,249', // magenta beam
      bubble: '34,211,238', // cyan glow
      decorA: ['#7C3AED', '#E879F9'], // glowing purple → magenta
      decorB: ['#0891B2', '#22D3EE'], // glowing cyan
      floor: '#03020C',
    },
  },
];
