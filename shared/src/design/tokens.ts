/**
 * SoleUp design tokens — source of truth (DESIGN.md §2 mirrors these values).
 *
 * ⚠️ BRAND ≠ WORLD (Principio-faro #3).
 * - `brand`  = permanent SoleUp identity (warm orange = energy). Used for ALL UI.
 * - `teal`   = kept only for world / aquarium-linked indicators.
 * - `aquarium` / water-* = ONLY inside the World component. Swapping world swaps only these.
 */

/** BRAND — permanent identity. Never depends on the active world. */
export const brand = {
  // Backgrounds (dark, permanent)
  bgDeep: '#0A1F2B',
  bgBase: '#0C2430',
  bgElevated: '#0E2A2E',
  bgGlass: 'rgba(255,255,255,0.04)',

  // Primary (warm orange = energy/movement)
  brand: '#FF8A5B',
  brandBright: '#FFA074',
  brandDeep: '#FF6B3A',

  // Teal — kept for world / aquarium-linked indicators only
  teal: '#2DD4BF',
  tealBright: '#5EEAD4',
  tealDeep: '#0D9488',

  // Warm accent (rewards / energy / sun)
  coral: '#FF8A5B',
  coralPressed: '#FF6B3A',
  sun: '#FFC861',

  // Text (white-water, not pure white)
  textHigh: '#EAF6F4',
  textMid: '#9DB8B5',
  textLow: '#5E7B78',

  // States (never aggressive red)
  positive: '#5EEAD4',
  neutralDown: '#6B8A86',
  warning: '#FFC861',

  // Hairline border
  border: 'rgba(255,255,255,0.06)',
} as const;

/** WORLD / Aquarium — used ONLY inside the aquarium component (DESIGN.md §7). */
export const aquarium = {
  waterClear: '#2DD4BF', // matches brand for harmony today, but a separate token
  waterGlow: '#5EEAD4',
  waterMurky: '#3A5A56', // murky/skip — muted, never alarming
  tankTop: '#0D1E2A',
  tankMid: '#091824',
  tankBottom: '#061520',
} as const;

/** Inhabitant tiers → illustration palette (CLAUDE.md roster). */
export const tierPalette = {
  teal: { body: '#2DD4BF', fin: '#5EEAD4', accent: '#0D9488' },
  bright: { body: '#5EEAD4', fin: '#A7F3E8', accent: '#2DD4BF' },
  gold: { body: '#FFC861', fin: '#FFE3A3', accent: '#FF8A5B' },
  coral: { body: '#FF8A5B', fin: '#FFB088', accent: '#FF6B3A' },
} as const;

export type Tier = keyof typeof tierPalette;

/**
 * Per-biome tier palettes. Each biome gets its OWN colour family so the same
 * `tier` renders a completely different hue depending on the active theme — this
 * is what makes biomes feel like distinct worlds, not recolours of the same fish.
 * Keyed by theme id; the aquarium's default ('home') reuses the base `tierPalette`.
 * A future world can add its own biome keys here too.
 */
export const biomeTierPalettes: Record<string, Record<Tier, { body: string; fin: string; accent: string }>> = {
  // 🐠 Home Tank — the familiar teal/gold/coral set (= base tierPalette)
  home: tierPalette,

  // 🐡 Tropical Reef — electric tropical: cyan, hot pink, sunflower, lime
  reef: {
    teal: { body: '#22D3EE', fin: '#67E8F9', accent: '#0891B2' },
    bright: { body: '#F472B6', fin: '#FBCFE8', accent: '#DB2777' }, // hot pink
    gold: { body: '#FDE047', fin: '#FEF08A', accent: '#F59E0B' }, // sunflower
    coral: { body: '#FB7185', fin: '#FDA4AF', accent: '#E11D48' }, // watermelon
  },

  // 🌿 Kelp Forest — earthy greens, ochre, rust; muted and natural
  kelp: {
    teal: { body: '#4ADE80', fin: '#86EFAC', accent: '#16A34A' }, // leaf green
    bright: { body: '#A3E635', fin: '#D9F99D', accent: '#65A30D' }, // lime
    gold: { body: '#CA8A04', fin: '#FACC15', accent: '#854D0E' }, // ochre
    coral: { body: '#EA580C', fin: '#FDBA74', accent: '#9A3412' }, // rust garibaldi
  },

  // ❄️ Frozen Sea — icy whites, pale blues, silver, frost violet
  frozen: {
    teal: { body: '#7DD3FC', fin: '#E0F2FE', accent: '#0EA5E9' }, // ice blue
    bright: { body: '#E2E8F0', fin: '#F8FAFC', accent: '#94A3B8' }, // silver/white
    gold: { body: '#C7D2FE', fin: '#E0E7FF', accent: '#818CF8' }, // frost violet
    coral: { body: '#A5F3FC', fin: '#CFFAFE', accent: '#22D3EE' }, // glacial cyan
  },

  // 🪼 Deep Abyss — bioluminescent neon on near-black: magenta, cyan, violet, lime
  abyss: {
    teal: { body: '#22D3EE', fin: '#A5F3FC', accent: '#06B6D4' }, // neon cyan
    bright: { body: '#E879F9', fin: '#F5D0FE', accent: '#C026D3' }, // neon magenta
    gold: { body: '#A3E635', fin: '#D9F99D', accent: '#65A30D' }, // glow lime
    coral: { body: '#C084FC', fin: '#E9D5FF', accent: '#9333EA' }, // glow violet
  },

  // ── 🌱 GARDEN world biomes (plant colours; confined to the garden, never UI) ──
  // 🌼 Wild Meadow — fresh greens, sunny yellow, white, cornflower
  'garden-meadow': {
    teal: { body: '#4ADE80', fin: '#86EFAC', accent: '#16A34A' }, // leaf green
    bright: { body: '#FAFAF9', fin: '#FFFFFF', accent: '#D4D4D8' }, // white daisy
    gold: { body: '#FACC15', fin: '#FDE68A', accent: '#CA8A04' }, // buttercup
    coral: { body: '#60A5FA', fin: '#BFDBFE', accent: '#2563EB' }, // cornflower blue
  },
  // 🌹 Rose Garden — reds, pinks, burgundy, blush
  'garden-rose': {
    teal: { body: '#22C55E', fin: '#86EFAC', accent: '#15803D' }, // foliage
    bright: { body: '#F472B6', fin: '#FBCFE8', accent: '#DB2777' }, // pink
    gold: { body: '#FB7185', fin: '#FECDD3', accent: '#E11D48' }, // rose red
    coral: { body: '#9F1239', fin: '#E11D48', accent: '#7F1D1D' }, // burgundy
  },
  // 🏡 Cottage Garden — warm mixed bed: sunflower, lavender, mauve, sage
  'garden-cottage': {
    teal: { body: '#65A30D', fin: '#A3E635', accent: '#3F6212' }, // sage
    bright: { body: '#A78BFA', fin: '#DDD6FE', accent: '#7C3AED' }, // lavender
    gold: { body: '#F59E0B', fin: '#FCD34D', accent: '#B45309' }, // sunflower
    coral: { body: '#E879A6', fin: '#F9C9DC', accent: '#BE3D6B' }, // hollyhock mauve
  },
  // 🍵 Zen Garden — soft cherry pink, maple red, muted green, moss
  'garden-zen': {
    teal: { body: '#84CC16', fin: '#BEF264', accent: '#4D7C0F' }, // moss
    bright: { body: '#FBCFE8', fin: '#FCE7F3', accent: '#F472B6' }, // cherry blossom
    gold: { body: '#D97706', fin: '#FBBF24', accent: '#92400E' }, // autumn maple
    coral: { body: '#DC2626', fin: '#F87171', accent: '#991B1B' }, // red maple
  },
  // 🌴 Tropical Greenhouse — vivid fuchsia, violet, lime, orange exotics
  'garden-tropical': {
    teal: { body: '#10B981', fin: '#6EE7B7', accent: '#047857' }, // jungle green
    bright: { body: '#D946EF', fin: '#F0ABFC', accent: '#A21CAF' }, // fuchsia orchid
    gold: { body: '#FB923C', fin: '#FDBA74', accent: '#EA580C' }, // heliconia orange
    coral: { body: '#8B5CF6', fin: '#C4B5FD', accent: '#6D28D9' }, // violet exotic
  },

  // ── 🐜 ANTHILL world biomes (each a real ant species; colours confined here) ──
  // Black Garden Ant — dark umber/amber with a few warm highlights
  'ant-black': {
    teal: { body: '#57433A', fin: '#8A6E5E', accent: '#2E2018' }, // dark brown ant
    bright: { body: '#A1745A', fin: '#C99A78', accent: '#6B4A33' }, // tan worker
    gold: { body: '#D9A24A', fin: '#F1C97A', accent: '#A06B22' }, // amber (eggs/seeds)
    coral: { body: '#8C5A3C', fin: '#B57E55', accent: '#5C3A24' }, // soldier russet
  },
  // Leafcutter — green leaf fragments + fungus pale, brown ants
  'ant-leaf': {
    teal: { body: '#4D7C0F', fin: '#84CC16', accent: '#365314' }, // carried leaf green
    bright: { body: '#A3A86B', fin: '#D9DCAE', accent: '#6E7340' }, // pale fungus
    gold: { body: '#C2843C', fin: '#E3B06A', accent: '#7C4F1E' }, // ant body
    coral: { body: '#8C5A3C', fin: '#B57E55', accent: '#5C3A24' }, // dark caste
  },
  // Fire Ant — coppery reds and oranges
  'ant-fire': {
    teal: { body: '#9A3412', fin: '#C2410C', accent: '#7C2D12' }, // deep rust
    bright: { body: '#EF4444', fin: '#FCA5A5', accent: '#B91C1C' }, // fire red
    gold: { body: '#F59E0B', fin: '#FCD34D', accent: '#B45309' }, // ember gold
    coral: { body: '#EA580C', fin: '#FB923C', accent: '#9A3412' }, // orange copper
  },
  // Carpenter Ant — wood browns, black, sawdust
  'ant-carpenter': {
    teal: { body: '#3F2A1C', fin: '#6B4A33', accent: '#231609' }, // near-black
    bright: { body: '#92704A', fin: '#C4A06A', accent: '#5C432A' }, // sawdust tan
    gold: { body: '#B98A4E', fin: '#E0BC7E', accent: '#7C5A2A' }, // pale wood
    coral: { body: '#6B4226', fin: '#9A6A40', accent: '#43280F' }, // dark wood
  },
  // Army Ant — intense black with amber/red highlights (endgame)
  'ant-army': {
    teal: { body: '#27211C', fin: '#544A40', accent: '#120D0A' }, // jet black
    bright: { body: '#B45309', fin: '#F59E0B', accent: '#7C2D12' }, // amber sheen
    gold: { body: '#D97706', fin: '#FBBF24', accent: '#92400E' }, // gold mandible
    coral: { body: '#991B1B', fin: '#DC2626', accent: '#7F1D1D' }, // blood red
  },

  // ── 🐝 HIVE world biomes (each a real bee species; colours confined here) ──
  // Honeybee — classic amber/gold + black stripes
  'hive-honeybee': {
    teal: { body: '#D97706', fin: '#FBBF24', accent: '#92400E' }, // amber bee
    bright: { body: '#F59E0B', fin: '#FCD34D', accent: '#B45309' }, // golden
    gold: { body: '#EAB308', fin: '#FDE68A', accent: '#A16207' }, // honey
    coral: { body: '#C2410C', fin: '#FB923C', accent: '#7C2D12' }, // warm brown
  },
  // Bumblebee — fuzzy black-and-yellow, warm earthy
  'hive-bumblebee': {
    teal: { body: '#3F3322', fin: '#6B5A3C', accent: '#231B10' }, // fuzzy black
    bright: { body: '#FACC15', fin: '#FEF08A', accent: '#CA8A04' }, // bright yellow band
    gold: { body: '#D97706', fin: '#FBBF24', accent: '#92400E' }, // amber pollen
    coral: { body: '#B45309', fin: '#F59E0B', accent: '#7C2D12' }, // rusty
  },
  // Mason bee — metallic blue-green iridescent + clay browns
  'hive-mason': {
    teal: { body: '#0E7490', fin: '#22D3EE', accent: '#155E75' }, // metallic teal
    bright: { body: '#059669', fin: '#34D399', accent: '#047857' }, // iridescent green
    gold: { body: '#A16207', fin: '#D9A24A', accent: '#713F12' }, // mud/clay
    coral: { body: '#7C3AED', fin: '#A78BFA', accent: '#5B21B6' }, // blue-violet sheen
  },
  // Stingless bee — tropical honey-green, soft
  'hive-stingless': {
    teal: { body: '#4D7C0F', fin: '#A3E635', accent: '#365314' }, // green
    bright: { body: '#CA8A04', fin: '#FDE047', accent: '#854D0E' }, // pale honey
    gold: { body: '#D97706', fin: '#FBBF24', accent: '#92400E' }, // amber resin
    coral: { body: '#0F766E', fin: '#2DD4BF', accent: '#115E59' }, // teal pot
  },
  // Honey Vault — luminous royal gold (endgame)
  'hive-vault': {
    teal: { body: '#B45309', fin: '#F59E0B', accent: '#78350F' }, // deep gold
    bright: { body: '#F59E0B', fin: '#FDE68A', accent: '#B45309' }, // glowing gold
    gold: { body: '#FACC15', fin: '#FEF9C3', accent: '#CA8A04' }, // luminous honey
    coral: { body: '#EA580C', fin: '#FDBA74', accent: '#9A3412' }, // royal amber
  },
};

/** Resolve the tier palette for a biome; falls back to the base palette. */
export function tierPaletteFor(themeId: string | null | undefined, tier: Tier) {
  const biome = themeId ? biomeTierPalettes[themeId] : undefined;
  return (biome ?? tierPalette)[tier];
}

export const radius = {
  sm: '8px',
  md: '12px',
  lg: '16px',
  xl: '24px',
  full: '9999px',
} as const;

export const space = {
  1: '4px',
  2: '8px',
  3: '12px',
  4: '16px',
  6: '24px',
  8: '32px',
  12: '48px',
} as const;

export const font = {
  ui: "'Inter', system-ui, -apple-system, sans-serif",
  display: "'Sora', 'Inter', system-ui, sans-serif",
} as const;

export const tokens = { brand, aquarium, tierPalette, radius, space, font } as const;
