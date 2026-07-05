'use client';

import {
  getTheme,
  getWorld,
  themeInhabitants,
  type WorldType,
} from '@soleup/shared';
import { useEffect, useState } from 'react';

/**
 * Web wrapper around the shared, world-agnostic World views. Renders the ACTIVE
 * world's own renderer (`world.View`): Aquarium, Garden, Anthill or Hive — each
 * has its own timer metaphor and inhabitants. Used on the landing (retention
 * section), dashboard and world pages.
 */
export function AquariumWidget({
  worldType = 'aquarium',
  themeId,
  clarity = 0.8,
  total = 0,
  limit,
  mode = 'clean',
  size = 'dashboard',
  nicknames,
  showInTank,
  rich = false,
}: {
  worldType?: WorldType;
  /** active biome id; falls back to the world's default theme */
  themeId?: string | null;
  clarity?: number;
  total?: number;
  limit?: number;
  mode?: 'clean' | 'feed';
  size?: 'popup' | 'dashboard' | 'hero';
  /** custom names + tank-label flags per inhabitant id (custom experience) */
  nicknames?: Record<string, string>;
  showInTank?: Record<string, boolean>;
  /** extra ambient detail (onboarding) — same aquarium, just lusher */
  rich?: boolean;
}) {
  const world = getWorld(worldType);
  const theme = getTheme(world, themeId);
  const View = world.View;
  // base roster (recoloured by the biome) + this biome's unlocked exclusives
  let inhabitants = themeInhabitants(world, theme.id, total);
  if (limit !== undefined) inhabitants = inhabitants.slice(0, limit);
  if (nicknames || showInTank) {
    inhabitants = inhabitants.map((inh) => ({
      ...inh,
      nickname: nicknames?.[inh.id],
      showName: showInTank?.[inh.id] ?? false,
    }));
  }
  // Resolve reduced-motion AFTER mount so the first client render matches the
  // server (where `window` is absent) — otherwise React reports a hydration
  // mismatch. Starts false (server value) and updates on the client.
  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  return (
    <View
      worldType={worldType}
      theme={theme}
      clarity={clarity}
      inhabitants={inhabitants}
      mode={mode}
      progress={0}
      size={size}
      reducedMotion={reducedMotion}
      rich={rich}
    />
  );
}
