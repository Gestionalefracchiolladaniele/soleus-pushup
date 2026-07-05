import type { ComponentType } from 'react';
import type { Tier } from '../design/tokens';
import type { WorldType } from '../types';

/**
 * Abstract World concept. The aquarium is the FIRST instance; future worlds
 * (anthill, garden, hive) plug in via the same interface — no rewrite.
 */

/** One unlockable inhabitant (fish, coral, plant…). */
export interface Inhabitant {
  id: string;
  label: string;
  /** total completed exercises required to unlock */
  threshold: number;
  /** drives the illustration palette */
  tier: Tier;
  /** simple shape key the renderer understands (kept world-agnostic-ish) */
  species: string;
  /** user-given name (custom experience). Falls back to `label` when unset. */
  nickname?: string;
  /** show the (nick)name floating above this one while it swims */
  showName?: boolean;
  /**
   * Which biome this inhabitant belongs to. Every biome is its OWN complete
   * collection of inhabitants whose thresholds restart from 0, so `themeId` is set
   * on every inhabitant (including the default biome). The biome you're viewing
   * shows only its own inhabitants, recoloured by that biome's palette.
   */
  themeId?: string;
}

export type WorldMode = 'clean' | 'feed';

/**
 * The biome colours a world View consumes. Names are world-agnostic (a hive would
 * map water*→honey, floor→comb) but the aquarium reads them as water. Applied by
 * the renderer as CSS custom properties, so themes never touch component logic.
 */
export interface ThemePalette {
  /** tank/background gradient stops, top → bottom */
  bgTop: string;
  bgMid: string;
  bgBottom: string;
  /** breathing water/atmosphere tint as an "r,g,b" triplet (e.g. "45,212,191") */
  tint: string;
  /** light-ray / glow colour */
  ray: string;
  /** bubble / particle colour */
  bubble: string;
  /** two decor (grass/coral) gradients, each [bottomColor, topColor] */
  decorA: [string, string];
  decorB: [string, string];
  /** floor / sediment colour */
  floor: string;
}

/**
 * A biome/skin INSIDE a world. Each WorldDefinition ships its OWN ordered list of
 * themes; index 0 is the default (always unlocked). Later themes open as the user
 * fills the world's BASE collection (`unlockAtPct`) and may be Pro-gated.
 *
 * Renderer-agnostic: the View reads `palette` to repaint the biome and never
 * hardcodes a theme. A future Hive/Anthill world ships its own 5 themes the same
 * way — no engine rewrite (Principio-faro #4, extended from worlds to themes).
 */
export interface WorldTheme {
  id: string;
  label: string;
  /** one-line vibe shown in the selector / unlock toast */
  tagline: string;
  /** small emoji/glyph for the theme chip */
  glyph: string;
  /**
   * % (0-100) of the world's BASE collection that must be unlocked before this
   * theme opens (0 = default). Computed on BASE inhabitants only, so it can never
   * deadlock on a theme's own exclusives.
   */
  unlockAtPct: number;
  /** when true, reaching `unlockAtPct` still shows "unlock with Pro" for free users */
  proOnly?: boolean;
  /** CSS custom-property values the View applies via a data-theme block */
  palette: ThemePalette;
}

/** Props the renderer receives — agnostic: it does NOT know which world it is. */
export interface WorldViewProps {
  worldType: WorldType;
  /** 0-1 resting clarity (recent consistency) */
  clarity: number;
  /** inhabitants currently present/unlocked */
  inhabitants: Inhabitant[];
  /** 'clean' = water clears top→down; 'feed' = food falls, fish rise */
  mode: WorldMode;
  /** 0-1 during a session — drives the cleaning/feeding band */
  progress: number;
  /**
   * Active biome palette/decor. When omitted the View uses its built-in default
   * (the world's first theme). The View applies it as CSS custom properties, so
   * it stays theme-agnostic.
   */
  theme?: WorldTheme;
  /**
   * True while an exercise session is running (countdown/active). When set, the
   * cleaning band is driven by `progress` from 0 (fully murky, top→down) even at
   * progress 0 — so the water starts dirty and clears downward, with no jump
   * from the resting `clarity` level. When false (resting), `clarity` is used.
   */
  sessionActive?: boolean;
  size?: 'popup' | 'dashboard' | 'hero';
  reducedMotion?: boolean;
  /**
   * Extra decorative density (more rays, grass, bubbles, rocks). The aquarium is
   * identical everywhere; this only adds ambient detail — used on the onboarding
   * preview to make the first impression feel lusher. Off by default.
   */
  rich?: boolean;
}

export interface WorldDefinition {
  type: WorldType;
  label: string;
  /** small emoji/glyph for selectors */
  glyph: string;
  /**
   * The full ordered roster (sorted by threshold). Includes BOTH the shared base
   * inhabitants (no `themeId`) and the per-theme exclusives (`themeId` set).
   */
  inhabitants: Inhabitant[];
  /** the world's biomes; index 0 is the default, always unlocked */
  themes: WorldTheme[];
  View: ComponentType<WorldViewProps>;
  /**
   * Pro-only world. The Aquarium is FREE (the daily value); the extra worlds
   * (garden/anthill/hive) are the Pro endgame. A free user can't select these —
   * the world selector shows them locked with an upgrade nudge.
   */
  proOnly?: boolean;
  /** one-line vibe shown in the world selector */
  tagline?: string;
}

/** Inhabitants unlocked at a given total of completed exercises. */
export function unlockedInhabitants(world: WorldDefinition, total: number): Inhabitant[] {
  return world.inhabitants.filter((i) => total >= i.threshold);
}

/** The next inhabitant to unlock + how many completed exercises remain. */
export function nextUnlock(
  world: WorldDefinition,
  total: number,
): { inhabitant: Inhabitant; remaining: number } | null {
  const next = world.inhabitants.find((i) => total < i.threshold);
  if (!next) return null;
  return { inhabitant: next, remaining: next.threshold - total };
}

// ─── Themes ────────────────────────────────────────────────────────────────
//
// Each biome is its OWN complete collection of 24 inhabitants whose thresholds
// restart from 0. You unlock the NEXT biome by completing `unlockAtPct` % of the
// PREVIOUS biome's collection — so progression cascades biome → biome.

/** The inhabitants belonging to a biome (its full own roster). */
export function themeRoster(world: WorldDefinition, themeId: string): Inhabitant[] {
  return world.inhabitants.filter((i) => i.themeId === themeId);
}

/** Inhabitants of a biome already unlocked at a completed-exercise total. */
export function themeInhabitants(
  world: WorldDefinition,
  themeId: string,
  total: number,
): Inhabitant[] {
  return themeRoster(world, themeId).filter((i) => total >= i.threshold);
}

/** % (0-100) of a specific biome's collection unlocked. */
export function themeCollectionPct(
  world: WorldDefinition,
  themeId: string,
  total: number,
): number {
  const roster = themeRoster(world, themeId);
  if (roster.length === 0) return 0;
  const unlocked = roster.filter((i) => total >= i.threshold).length;
  return Math.round((unlocked / roster.length) * 100);
}

/**
 * Is a theme unlocked? The first biome is always open; each later biome opens
 * once the PREVIOUS biome is `unlockAtPct` % complete (cascading progression).
 */
export function isThemeUnlocked(
  world: WorldDefinition,
  theme: WorldTheme,
  total: number,
): boolean {
  const idx = world.themes.findIndex((t) => t.id === theme.id);
  if (idx <= 0 || theme.unlockAtPct <= 0) return true;
  const prev = world.themes[idx - 1];
  if (!prev) return true;
  return themeCollectionPct(world, prev.id, total) >= theme.unlockAtPct;
}

/** The themes a user has unlocked so far (always at least the first). */
export function unlockedThemes(world: WorldDefinition, total: number): WorldTheme[] {
  return world.themes.filter((t) => isThemeUnlocked(world, t, total));
}

/** Resolve a theme by id within a world; falls back to the default (index 0). */
export function getTheme(world: WorldDefinition, themeId: string | null | undefined): WorldTheme {
  const found = world.themes.find((t) => t.id === themeId);
  if (found) return found;
  const first = world.themes[0];
  if (!first) throw new Error(`World "${world.type}" has no themes`);
  return first;
}

/**
 * The next still-locked theme + how many % of the gating (previous) biome remain.
 * `gatingThemeId` is the biome whose completion unlocks it (what to show progress for).
 */
export function nextTheme(
  world: WorldDefinition,
  total: number,
): { theme: WorldTheme; gatingThemeId: string; havePct: number; remainingPct: number } | null {
  for (let i = 1; i < world.themes.length; i++) {
    const theme = world.themes[i];
    if (!theme) continue;
    if (!isThemeUnlocked(world, theme, total)) {
      const prev = world.themes[i - 1];
      if (!prev) continue;
      const havePct = themeCollectionPct(world, prev.id, total);
      return {
        theme,
        gatingThemeId: prev.id,
        havePct,
        remainingPct: Math.max(0, theme.unlockAtPct - havePct),
      };
    }
  }
  return null;
}
