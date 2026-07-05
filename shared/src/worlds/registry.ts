import type { WorldType } from '../types';
import { anthillWorld } from './anthill/definition';
import { aquariumWorld } from './aquarium/definition';
import { gardenWorld } from './garden/definition';
import { hiveWorld } from './hive/definition';
import type { WorldDefinition } from './types';

/**
 * World registry. The "active world" selector reads from here, so new worlds
 * appear automatically once added to WORLDS — no rewrite (Principio-faro #4).
 * The aquarium is the FREE world; garden/anthill/hive are Pro.
 */
export const WORLDS: Record<WorldType, WorldDefinition> = {
  aquarium: aquariumWorld,
  garden: gardenWorld,
  anthill: anthillWorld,
  hive: hiveWorld,
};

/** Resolve a world; falls back to the aquarium for unknown types. */
export function getWorld(type: WorldType | string): WorldDefinition {
  return (WORLDS as Record<string, WorldDefinition>)[type] ?? aquariumWorld;
}

export function listWorlds(): WorldDefinition[] {
  return Object.values(WORLDS).filter((w): w is WorldDefinition => Boolean(w));
}

/** Is this world available to the user? Free users only get non-`proOnly` worlds. */
export function isWorldUnlocked(world: WorldDefinition, isPro: boolean): boolean {
  return isPro || !world.proOnly;
}

/**
 * Worlds the user can actually select. Free users see only free worlds (the
 * Aquarium); Pro users see all. `proOnly` worlds still appear in the selector for
 * free users (shown locked) — that's a UI choice, so this returns the SELECTABLE
 * set; use `listWorlds()` + `isWorldUnlocked()` when you want to show locked ones.
 */
export function accessibleWorlds(isPro: boolean): WorldDefinition[] {
  return listWorlds().filter((w) => isWorldUnlocked(w, isPro));
}
