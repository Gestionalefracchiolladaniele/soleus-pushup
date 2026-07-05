import type { Tier } from '../../design/tokens';
import type { Inhabitant } from '../types';

/**
 * HIVE roster — FIVE biomes (real bee species), each a complete collection of 24.
 * Same rising lifetime scale as the other worlds: a biome's first threshold sits
 * ABOVE the previous biome's 70% gate, so a freshly opened biome shows none of its
 * inhabitants pre-unlocked.
 *
 * Collect CREATURES (queen/workers/drones/foragers/guards + nurse) AND real comb
 * ELEMENTS (honey cell, brood/capped cell, pollen, royal jelly, propolis, wax
 * flake, nectar droplet). Species map to reusable SVG shapes in HiveView.
 */
type Spec = { id: string; label: string; species: string; tier: Tier };

const HONEYBEE_LADDER = [
  0, 3, 7, 12, 18, 24, 31, 38, 46, 54, 62, 70, 78, 84, 88, 90, 92, 100, 108, 116, 122, 126, 129, 130,
];
const BUMBLE_LADDER = [
  140, 150, 161, 173, 185, 198, 211, 224, 237, 248, 255, 268, 282, 296, 310, 322, 334, 343, 350, 355, 358, 359, 360, 360,
];
const MASON_LADDER = [
  380, 393, 407, 422, 437, 453, 469, 485, 501, 514, 520, 537, 553, 569, 585, 600, 614, 626, 636, 644, 650, 655, 658, 660,
];
const STINGLESS_LADDER = [
  690, 706, 723, 741, 760, 780, 801, 823, 846, 868, 880, 905, 928, 950, 970, 988, 1004, 1018, 1030, 1039, 1045, 1048, 1050, 1050,
];
const VAULT_LADDER = [
  1090, 1106, 1123, 1141, 1160, 1180, 1201, 1223, 1246, 1268, 1288, 1308, 1326, 1342, 1356, 1368, 1378, 1386, 1392, 1396, 1398, 1399, 1400, 1400,
];

const LADDERS: Record<string, number[]> = {
  'hive-honeybee': HONEYBEE_LADDER,
  'hive-bumblebee': BUMBLE_LADDER,
  'hive-mason': MASON_LADDER,
  'hive-stingless': STINGLESS_LADDER,
  'hive-vault': VAULT_LADDER,
};

function biome(themeId: string, specs: Spec[]): Inhabitant[] {
  const ladder = LADDERS[themeId] ?? HONEYBEE_LADDER;
  return specs.map((s, i) => ({
    id: s.id,
    label: s.label,
    species: s.species,
    tier: s.tier,
    threshold: ladder[i] ?? ladder[ladder.length - 1] ?? 0,
    themeId,
  }));
}

// 🐝 Honeybee
const HONEYBEE: Spec[] = [
  { id: 'honeybee-worker', label: 'Worker', species: 'worker', tier: 'teal' },
  { id: 'honeybee-forager', label: 'Forager', species: 'forager', tier: 'bright' },
  { id: 'honeybee-honey', label: 'Honey Cell', species: 'honeycell', tier: 'gold' },
  { id: 'honeybee-pollen', label: 'Pollen', species: 'pollen', tier: 'gold' },
  { id: 'honeybee-drone', label: 'Drone', species: 'drone', tier: 'bright' },
  { id: 'honeybee-brood', label: 'Brood Cell', species: 'broodcell', tier: 'teal' },
  { id: 'honeybee-nurse', label: 'Nurse', species: 'worker', tier: 'bright' },
  { id: 'honeybee-larva', label: 'Larva', species: 'larva', tier: 'gold' },
  { id: 'honeybee-guard', label: 'Guard', species: 'worker', tier: 'coral' },
  { id: 'honeybee-builder', label: 'Wax Builder', species: 'worker', tier: 'gold' },
  { id: 'honeybee-wax', label: 'Wax Flake', species: 'wax', tier: 'bright' },
  { id: 'honeybee-nectar', label: 'Nectar Drop', species: 'nectar', tier: 'gold' },
  { id: 'honeybee-capped', label: 'Capped Cell', species: 'cappedcell', tier: 'teal' },
  { id: 'honeybee-fanner', label: 'Fanner', species: 'worker', tier: 'bright' },
  { id: 'honeybee-scout', label: 'Scout', species: 'forager', tier: 'coral' },
  { id: 'honeybee-propolis', label: 'Propolis', species: 'propolis', tier: 'coral' },
  { id: 'honeybee-pupa', label: 'Pupa', species: 'pupa', tier: 'gold' },
  { id: 'honeybee-egg', label: 'Egg', species: 'egg', tier: 'bright' },
  { id: 'honeybee-undertaker', label: 'Undertaker', species: 'worker', tier: 'teal' },
  { id: 'honeybee-waggle', label: 'Waggle Dancer', species: 'forager', tier: 'gold' },
  { id: 'honeybee-royaljelly', label: 'Royal Jelly', species: 'royaljelly', tier: 'bright' },
  { id: 'honeybee-comb', label: 'Comb Panel', species: 'comb', tier: 'gold' },
  { id: 'honeybee-queencell', label: 'Queen Cell', species: 'queencell', tier: 'coral' },
  { id: 'honeybee-queen', label: 'Queen', species: 'queen', tier: 'gold' },
];

// 🐝 Bumblebee
const BUMBLE: Spec[] = [
  { id: 'bumble-worker', label: 'Worker', species: 'worker', tier: 'bright' },
  { id: 'bumble-forager', label: 'Forager', species: 'forager', tier: 'gold' },
  { id: 'bumble-pot', label: 'Honey Pot', species: 'honeypot', tier: 'gold' },
  { id: 'bumble-pollen', label: 'Pollen Ball', species: 'pollen', tier: 'gold' },
  { id: 'bumble-queen-emerg', label: 'Foundress', species: 'queen', tier: 'bright' },
  { id: 'bumble-brood', label: 'Brood Clump', species: 'broodcell', tier: 'teal' },
  { id: 'bumble-nurse', label: 'Nurse', species: 'worker', tier: 'gold' },
  { id: 'bumble-larva', label: 'Larva', species: 'larva', tier: 'bright' },
  { id: 'bumble-guard', label: 'Guard', species: 'worker', tier: 'coral' },
  { id: 'bumble-male', label: 'Male', species: 'drone', tier: 'bright' },
  { id: 'bumble-wax', label: 'Wax Canopy', species: 'wax', tier: 'gold' },
  { id: 'bumble-nectar', label: 'Nectar Drop', species: 'nectar', tier: 'gold' },
  { id: 'bumble-cocoon', label: 'Cocoon', species: 'pupa', tier: 'bright' },
  { id: 'bumble-buzz', label: 'Buzz Pollinator', species: 'forager', tier: 'coral' },
  { id: 'bumble-scout', label: 'Scout', species: 'forager', tier: 'gold' },
  { id: 'bumble-mossnest', label: 'Moss Nest', species: 'comb', tier: 'teal' },
  { id: 'bumble-egg', label: 'Egg Clump', species: 'egg', tier: 'bright' },
  { id: 'bumble-cuckoo', label: 'Cuckoo Bee', species: 'drone', tier: 'coral' },
  { id: 'bumble-pollenbasket', label: 'Pollen Basket', species: 'pollen', tier: 'coral' },
  { id: 'bumble-gyne', label: 'New Queen', species: 'queen', tier: 'gold' },
  { id: 'bumble-nectarpot', label: 'Nectar Pot', species: 'honeypot', tier: 'bright' },
  { id: 'bumble-waxflake', label: 'Wax Flake', species: 'wax', tier: 'bright' },
  { id: 'bumble-bigworker', label: 'Large Worker', species: 'worker', tier: 'gold' },
  { id: 'bumble-queen', label: 'Queen', species: 'queen', tier: 'gold' },
];

// 🛠️ Mason Bee (solitary)
const MASON: Spec[] = [
  { id: 'mason-female', label: 'Female', species: 'worker', tier: 'teal' },
  { id: 'mason-forager', label: 'Forager', species: 'forager', tier: 'bright' },
  { id: 'mason-mudcell', label: 'Mud Cell', species: 'mudcell', tier: 'gold' },
  { id: 'mason-pollen', label: 'Pollen Loaf', species: 'pollen', tier: 'gold' },
  { id: 'mason-male', label: 'Male', species: 'drone', tier: 'coral' },
  { id: 'mason-cocoon', label: 'Cocoon', species: 'pupa', tier: 'gold' },
  { id: 'mason-larva', label: 'Larva', species: 'larva', tier: 'bright' },
  { id: 'mason-tube', label: 'Nest Tube', species: 'tube', tier: 'teal' },
  { id: 'mason-egg', label: 'Egg', species: 'egg', tier: 'bright' },
  { id: 'mason-mudball', label: 'Mud Ball', species: 'propolis', tier: 'gold' },
  { id: 'mason-builder', label: 'Mud Builder', species: 'worker', tier: 'gold' },
  { id: 'mason-nectar', label: 'Nectar Drop', species: 'nectar', tier: 'bright' },
  { id: 'mason-leafcutter', label: 'Leafcutter Bee', species: 'forager', tier: 'teal' },
  { id: 'mason-metallic', label: 'Metallic Bee', species: 'worker', tier: 'teal' },
  { id: 'mason-partition', label: 'Cell Partition', species: 'mudcell', tier: 'bright' },
  { id: 'mason-reed', label: 'Reed Nest', species: 'tube', tier: 'gold' },
  { id: 'mason-pollenmass', label: 'Pollen Mass', species: 'pollen', tier: 'coral' },
  { id: 'mason-wasp', label: 'Guest Wasp', species: 'drone', tier: 'gold' },
  { id: 'mason-prepupa', label: 'Prepupa', species: 'larva', tier: 'gold' },
  { id: 'mason-blue', label: 'Blue Orchard Bee', species: 'worker', tier: 'bright' },
  { id: 'mason-mite', label: 'Pollen Mite', species: 'wax', tier: 'coral' },
  { id: 'mason-cap', label: 'Mud Cap', species: 'mudcell', tier: 'coral' },
  { id: 'mason-hornface', label: 'Hornfaced Bee', species: 'worker', tier: 'gold' },
  { id: 'mason-queen', label: 'Matriarch', species: 'queen', tier: 'gold' },
];

// 🍯 Stingless Bee
const STINGLESS: Spec[] = [
  { id: 'stingless-worker', label: 'Worker', species: 'worker', tier: 'teal' },
  { id: 'stingless-forager', label: 'Forager', species: 'forager', tier: 'bright' },
  { id: 'stingless-pot', label: 'Honey Pot', species: 'honeypot', tier: 'gold' },
  { id: 'stingless-pollen', label: 'Pollen Pot', species: 'pollen', tier: 'gold' },
  { id: 'stingless-drone', label: 'Drone', species: 'drone', tier: 'bright' },
  { id: 'stingless-brood', label: 'Brood Disc', species: 'broodcell', tier: 'teal' },
  { id: 'stingless-nurse', label: 'Nurse', species: 'worker', tier: 'gold' },
  { id: 'stingless-larva', label: 'Larva', species: 'larva', tier: 'bright' },
  { id: 'stingless-guard', label: 'Guard', species: 'worker', tier: 'coral' },
  { id: 'stingless-resin', label: 'Resin Glob', species: 'propolis', tier: 'gold' },
  { id: 'stingless-cerumen', label: 'Cerumen', species: 'wax', tier: 'bright' },
  { id: 'stingless-nectar', label: 'Nectar Drop', species: 'nectar', tier: 'gold' },
  { id: 'stingless-cocoon', label: 'Cocoon', species: 'pupa', tier: 'bright' },
  { id: 'stingless-builder', label: 'Pot Builder', species: 'worker', tier: 'gold' },
  { id: 'stingless-scout', label: 'Scout', species: 'forager', tier: 'coral' },
  { id: 'stingless-entrance', label: 'Wax Entrance', species: 'tube', tier: 'teal' },
  { id: 'stingless-egg', label: 'Egg', species: 'egg', tier: 'bright' },
  { id: 'stingless-soldier', label: 'Soldier', species: 'worker', tier: 'coral' },
  { id: 'stingless-pollenmass', label: 'Pollen Mass', species: 'pollen', tier: 'coral' },
  { id: 'stingless-gyne', label: 'Virgin Queen', species: 'queen', tier: 'bright' },
  { id: 'stingless-honeystore', label: 'Honey Store', species: 'honeypot', tier: 'bright' },
  { id: 'stingless-involucrum', label: 'Involucrum', species: 'comb', tier: 'teal' },
  { id: 'stingless-bigworker', label: 'Large Worker', species: 'worker', tier: 'gold' },
  { id: 'stingless-queen', label: 'Queen', species: 'queen', tier: 'gold' },
];

// 👑 Honey Vault (endgame)
const VAULT: Spec[] = [
  { id: 'vault-worker', label: 'Golden Worker', species: 'worker', tier: 'gold' },
  { id: 'vault-forager', label: 'Golden Forager', species: 'forager', tier: 'bright' },
  { id: 'vault-honey', label: 'Honey Cell', species: 'honeycell', tier: 'gold' },
  { id: 'vault-pollen', label: 'Pollen', species: 'pollen', tier: 'gold' },
  { id: 'vault-drone', label: 'Drone', species: 'drone', tier: 'bright' },
  { id: 'vault-capped', label: 'Capped Honey', species: 'cappedcell', tier: 'gold' },
  { id: 'vault-nurse', label: 'Nurse', species: 'worker', tier: 'bright' },
  { id: 'vault-larva', label: 'Larva', species: 'larva', tier: 'gold' },
  { id: 'vault-guard', label: 'Royal Guard', species: 'worker', tier: 'coral' },
  { id: 'vault-comb', label: 'Golden Comb', species: 'comb', tier: 'gold' },
  { id: 'vault-wax', label: 'Wax Flake', species: 'wax', tier: 'bright' },
  { id: 'vault-nectar', label: 'Nectar Drop', species: 'nectar', tier: 'gold' },
  { id: 'vault-royaljelly', label: 'Royal Jelly', species: 'royaljelly', tier: 'bright' },
  { id: 'vault-fanner', label: 'Fanner', species: 'worker', tier: 'gold' },
  { id: 'vault-scout', label: 'Scout', species: 'forager', tier: 'coral' },
  { id: 'vault-propolis', label: 'Propolis Seal', species: 'propolis', tier: 'coral' },
  { id: 'vault-pupa', label: 'Pupa', species: 'pupa', tier: 'gold' },
  { id: 'vault-egg', label: 'Egg', species: 'egg', tier: 'bright' },
  { id: 'vault-attendant', label: 'Queen Attendant', species: 'worker', tier: 'gold' },
  { id: 'vault-waggle', label: 'Waggle Dancer', species: 'forager', tier: 'gold' },
  { id: 'vault-queencell', label: 'Royal Cell', species: 'queencell', tier: 'coral' },
  { id: 'vault-store', label: 'Honey Vault', species: 'honeypot', tier: 'gold' },
  { id: 'vault-princess', label: 'Princess', species: 'queen', tier: 'bright' },
  { id: 'vault-queen', label: 'Golden Queen', species: 'queen', tier: 'gold' },
];

export const HIVE_ROSTER: Inhabitant[] = [
  ...biome('hive-honeybee', HONEYBEE),
  ...biome('hive-bumblebee', BUMBLE),
  ...biome('hive-mason', MASON),
  ...biome('hive-stingless', STINGLESS),
  ...biome('hive-vault', VAULT),
];

export const HIVE_FREE_LIMIT = 3;
