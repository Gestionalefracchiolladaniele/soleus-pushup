'use client';

import { tierPaletteFor, type Tier } from '../design/tokens';
import { antShape } from './anthill/AnthillView';
import { Fish } from './aquarium/Fish';
import { plantShape } from './garden/GardenView';
import { hiveShape } from './hive/HiveView';
import type { WorldType } from '../types';

/**
 * One inhabitant drawn as a small static icon, for collection grids on any world.
 * Dispatches to that world's own SVG shape (fish / plant / ant / bee + comb),
 * recoloured by the active biome via `tierPaletteFor`. The aquarium keeps using
 * its richer animated `Fish`; the other worlds draw a still silhouette.
 */
export function InhabitantIcon({
  worldType,
  species,
  tier,
  themeId,
  size = 48,
  reducedMotion = true,
}: {
  worldType: WorldType;
  species: string;
  tier: Tier;
  themeId?: string;
  size?: number;
  reducedMotion?: boolean;
}) {
  if (worldType === 'aquarium') {
    return (
      <Fish species={species} tier={tier} themeId={themeId} size={size} reducedMotion={reducedMotion} />
    );
  }
  const p = tierPaletteFor(themeId, tier);
  const shape =
    worldType === 'garden'
      ? plantShape(species, p)
      : worldType === 'anthill'
        ? antShape(species, p)
        : hiveShape(species, p);
  return (
    <svg width={size} height={size * 0.75} viewBox="0 0 64 48" fill="none" aria-hidden="true">
      {shape}
    </svg>
  );
}
