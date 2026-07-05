import type { Tier } from '../../design/tokens';
import type { Inhabitant } from '../types';

/**
 * ANTHILL roster — FIVE biomes (real ant species), each a complete collection of
 * 24. Same rising lifetime scale as the aquarium/garden: a biome's first threshold
 * sits ABOVE the previous biome's 70% gate, so a freshly opened biome shows none
 * of its inhabitants pre-unlocked.
 *
 * Collect CREATURES (queen/workers/soldiers/foragers/winged + guest beetles, mites,
 * farmed aphids) AND real NEST ELEMENTS (eggs/larvae/pupae, stored seeds, the
 * cultivated fungus, carried leaf fragments). Species map to reusable SVG shapes
 * in AnthillView; colour comes from the biome palette.
 */
type Spec = { id: string; label: string; species: string; tier: Tier };

const BLACK_LADDER = [
  0, 3, 7, 12, 18, 24, 31, 38, 46, 54, 62, 70, 78, 84, 88, 90, 92, 100, 108, 116, 122, 126, 129, 130,
];
const LEAF_LADDER = [
  140, 150, 161, 173, 185, 198, 211, 224, 237, 248, 255, 268, 282, 296, 310, 322, 334, 343, 350, 355, 358, 359, 360, 360,
];
const FIRE_LADDER = [
  380, 393, 407, 422, 437, 453, 469, 485, 501, 514, 520, 537, 553, 569, 585, 600, 614, 626, 636, 644, 650, 655, 658, 660,
];
const CARPENTER_LADDER = [
  690, 706, 723, 741, 760, 780, 801, 823, 846, 868, 880, 905, 928, 950, 970, 988, 1004, 1018, 1030, 1039, 1045, 1048, 1050, 1050,
];
const ARMY_LADDER = [
  1090, 1106, 1123, 1141, 1160, 1180, 1201, 1223, 1246, 1268, 1288, 1308, 1326, 1342, 1356, 1368, 1378, 1386, 1392, 1396, 1398, 1399, 1400, 1400,
];

const LADDERS: Record<string, number[]> = {
  'ant-black': BLACK_LADDER,
  'ant-leaf': LEAF_LADDER,
  'ant-fire': FIRE_LADDER,
  'ant-carpenter': CARPENTER_LADDER,
  'ant-army': ARMY_LADDER,
};

function biome(themeId: string, specs: Spec[]): Inhabitant[] {
  const ladder = LADDERS[themeId] ?? BLACK_LADDER;
  return specs.map((s, i) => ({
    id: s.id,
    label: s.label,
    species: s.species,
    tier: s.tier,
    threshold: ladder[i] ?? ladder[ladder.length - 1] ?? 0,
    themeId,
  }));
}

// 🐜 Black Garden Ant
const BLACK: Spec[] = [
  { id: 'black-worker', label: 'Worker', species: 'worker', tier: 'bright' },
  { id: 'black-forager', label: 'Forager', species: 'forager', tier: 'bright' },
  { id: 'black-egg', label: 'Eggs', species: 'egg', tier: 'gold' },
  { id: 'black-larva', label: 'Larva', species: 'larva', tier: 'gold' },
  { id: 'black-soldier', label: 'Soldier', species: 'soldier', tier: 'coral' },
  { id: 'black-pupa', label: 'Pupa', species: 'pupa', tier: 'gold' },
  { id: 'black-aphid', label: 'Farmed Aphid', species: 'aphid', tier: 'teal' },
  { id: 'black-seed', label: 'Stored Seed', species: 'seed', tier: 'gold' },
  { id: 'black-nurse', label: 'Nurse', species: 'worker', tier: 'teal' },
  { id: 'black-scout', label: 'Scout', species: 'forager', tier: 'coral' },
  { id: 'black-springtail', label: 'Springtail', species: 'mite', tier: 'teal' },
  { id: 'black-beetle', label: 'Guest Beetle', species: 'beetle', tier: 'coral' },
  { id: 'black-droplet', label: 'Honeydew', species: 'droplet', tier: 'gold' },
  { id: 'black-worker2', label: 'Tunneller', species: 'worker', tier: 'bright' },
  { id: 'black-major', label: 'Major Worker', species: 'soldier', tier: 'bright' },
  { id: 'black-mite', label: 'Mite', species: 'mite', tier: 'coral' },
  { id: 'black-grub', label: 'Grub', species: 'larva', tier: 'teal' },
  { id: 'black-cocoon', label: 'Cocoon', species: 'pupa', tier: 'bright' },
  { id: 'black-millipede', label: 'Millipede', species: 'millipede', tier: 'teal' },
  { id: 'black-winged', label: 'Winged Male', species: 'winged', tier: 'coral' },
  { id: 'black-princess', label: 'Princess', species: 'winged', tier: 'gold' },
  { id: 'black-cache', label: 'Seed Cache', species: 'seed', tier: 'bright' },
  { id: 'black-guard', label: 'Gate Guard', species: 'soldier', tier: 'coral' },
  { id: 'black-queen', label: 'Queen', species: 'queen', tier: 'gold' },
];

// 🍃 Leafcutter
const LEAF: Spec[] = [
  { id: 'leaf-carrier', label: 'Leaf Carrier', species: 'leafcarry', tier: 'teal' },
  { id: 'leaf-worker', label: 'Worker', species: 'worker', tier: 'gold' },
  { id: 'leaf-fungus', label: 'Fungus Garden', species: 'fungus', tier: 'bright' },
  { id: 'leaf-fragment', label: 'Leaf Fragment', species: 'leaf', tier: 'teal' },
  { id: 'leaf-soldier', label: 'Soldier', species: 'soldier', tier: 'coral' },
  { id: 'leaf-minim', label: 'Minim', species: 'mite', tier: 'gold' },
  { id: 'leaf-egg', label: 'Eggs', species: 'egg', tier: 'bright' },
  { id: 'leaf-larva', label: 'Larva', species: 'larva', tier: 'bright' },
  { id: 'leaf-media', label: 'Media Worker', species: 'worker', tier: 'gold' },
  { id: 'leaf-gardener', label: 'Fungus Gardener', species: 'worker', tier: 'bright' },
  { id: 'leaf-trail', label: 'Trail Worker', species: 'forager', tier: 'teal' },
  { id: 'leaf-mushroom', label: 'Mushroom', species: 'fungus', tier: 'gold' },
  { id: 'leaf-pupa', label: 'Pupa', species: 'pupa', tier: 'bright' },
  { id: 'leaf-waste', label: 'Waste Worker', species: 'worker', tier: 'coral' },
  { id: 'leaf-beetle', label: 'Guest Beetle', species: 'beetle', tier: 'teal' },
  { id: 'leaf-petiole', label: 'Leaf Roll', species: 'leaf', tier: 'gold' },
  { id: 'leaf-mite', label: 'Mite', species: 'mite', tier: 'coral' },
  { id: 'leaf-major', label: 'Major', species: 'soldier', tier: 'gold' },
  { id: 'leaf-springtail', label: 'Springtail', species: 'mite', tier: 'teal' },
  { id: 'leaf-winged', label: 'Winged Female', species: 'winged', tier: 'bright' },
  { id: 'leaf-drone', label: 'Drone', species: 'winged', tier: 'coral' },
  { id: 'leaf-spore', label: 'Spore Cluster', species: 'fungus', tier: 'bright' },
  { id: 'leaf-supermajor', label: 'Supermajor', species: 'soldier', tier: 'coral' },
  { id: 'leaf-queen', label: 'Queen', species: 'queen', tier: 'gold' },
];

// 🔥 Fire Ant
const FIRE: Spec[] = [
  { id: 'fire-worker', label: 'Worker', species: 'worker', tier: 'bright' },
  { id: 'fire-forager', label: 'Forager', species: 'forager', tier: 'gold' },
  { id: 'fire-egg', label: 'Eggs', species: 'egg', tier: 'gold' },
  { id: 'fire-larva', label: 'Larva', species: 'larva', tier: 'bright' },
  { id: 'fire-soldier', label: 'Soldier', species: 'soldier', tier: 'coral' },
  { id: 'fire-pupa', label: 'Pupa', species: 'pupa', tier: 'gold' },
  { id: 'fire-raft', label: 'Raft Cluster', species: 'cluster', tier: 'coral' },
  { id: 'fire-seed', label: 'Stored Seed', species: 'seed', tier: 'gold' },
  { id: 'fire-nurse', label: 'Nurse', species: 'worker', tier: 'bright' },
  { id: 'fire-scout', label: 'Scout', species: 'forager', tier: 'coral' },
  { id: 'fire-mite', label: 'Phorid Mite', species: 'mite', tier: 'bright' },
  { id: 'fire-beetle', label: 'Beetle', species: 'beetle', tier: 'coral' },
  { id: 'fire-droplet', label: 'Venom Droplet', species: 'droplet', tier: 'bright' },
  { id: 'fire-tunneller', label: 'Tunneller', species: 'worker', tier: 'gold' },
  { id: 'fire-major', label: 'Major', species: 'soldier', tier: 'bright' },
  { id: 'fire-grub', label: 'Grub', species: 'larva', tier: 'coral' },
  { id: 'fire-cocoon', label: 'Cocoon', species: 'pupa', tier: 'bright' },
  { id: 'fire-cluster', label: 'Brood Cluster', species: 'cluster', tier: 'gold' },
  { id: 'fire-winged', label: 'Winged Male', species: 'winged', tier: 'coral' },
  { id: 'fire-princess', label: 'Princess', species: 'winged', tier: 'gold' },
  { id: 'fire-cache', label: 'Food Cache', species: 'seed', tier: 'bright' },
  { id: 'fire-guard', label: 'Gate Guard', species: 'soldier', tier: 'coral' },
  { id: 'fire-supermajor', label: 'Supermajor', species: 'soldier', tier: 'gold' },
  { id: 'fire-queen', label: 'Queen', species: 'queen', tier: 'gold' },
];

// 🪵 Carpenter Ant
const CARPENTER: Spec[] = [
  { id: 'carp-worker', label: 'Worker', species: 'worker', tier: 'bright' },
  { id: 'carp-forager', label: 'Forager', species: 'forager', tier: 'gold' },
  { id: 'carp-sawdust', label: 'Sawdust Pile', species: 'sawdust', tier: 'gold' },
  { id: 'carp-larva', label: 'Larva', species: 'larva', tier: 'bright' },
  { id: 'carp-soldier', label: 'Soldier', species: 'soldier', tier: 'coral' },
  { id: 'carp-pupa', label: 'Pupa', species: 'pupa', tier: 'gold' },
  { id: 'carp-egg', label: 'Eggs', species: 'egg', tier: 'bright' },
  { id: 'carp-gallery', label: 'Wood Gallery', species: 'gallery', tier: 'teal' },
  { id: 'carp-nurse', label: 'Nurse', species: 'worker', tier: 'teal' },
  { id: 'carp-scout', label: 'Scout', species: 'forager', tier: 'coral' },
  { id: 'carp-mite', label: 'Mite', species: 'mite', tier: 'bright' },
  { id: 'carp-beetle', label: 'Wood Beetle', species: 'beetle', tier: 'gold' },
  { id: 'carp-droplet', label: 'Honeydew', species: 'droplet', tier: 'gold' },
  { id: 'carp-major', label: 'Major', species: 'soldier', tier: 'bright' },
  { id: 'carp-tunneller', label: 'Tunneller', species: 'worker', tier: 'gold' },
  { id: 'carp-grub', label: 'Grub', species: 'larva', tier: 'teal' },
  { id: 'carp-cocoon', label: 'Cocoon', species: 'pupa', tier: 'bright' },
  { id: 'carp-shaving', label: 'Wood Shaving', species: 'sawdust', tier: 'bright' },
  { id: 'carp-winged', label: 'Winged Male', species: 'winged', tier: 'coral' },
  { id: 'carp-princess', label: 'Princess', species: 'winged', tier: 'gold' },
  { id: 'carp-millipede', label: 'Millipede', species: 'millipede', tier: 'teal' },
  { id: 'carp-guard', label: 'Door Guard', species: 'soldier', tier: 'coral' },
  { id: 'carp-supermajor', label: 'Supermajor', species: 'soldier', tier: 'gold' },
  { id: 'carp-queen', label: 'Queen', species: 'queen', tier: 'gold' },
];

// ⚔️ Army Ant (endgame)
const ARMY: Spec[] = [
  { id: 'army-worker', label: 'Worker', species: 'worker', tier: 'bright' },
  { id: 'army-forager', label: 'Raider', species: 'forager', tier: 'gold' },
  { id: 'army-bivouac', label: 'Bivouac', species: 'cluster', tier: 'coral' },
  { id: 'army-larva', label: 'Larva', species: 'larva', tier: 'bright' },
  { id: 'army-soldier', label: 'Soldier', species: 'soldier', tier: 'coral' },
  { id: 'army-pupa', label: 'Pupa', species: 'pupa', tier: 'gold' },
  { id: 'army-egg', label: 'Eggs', species: 'egg', tier: 'bright' },
  { id: 'army-column', label: 'Marching Column', species: 'cluster', tier: 'gold' },
  { id: 'army-submajor', label: 'Submajor', species: 'soldier', tier: 'bright' },
  { id: 'army-scout', label: 'Scout', species: 'forager', tier: 'coral' },
  { id: 'army-mite', label: 'Mite', species: 'mite', tier: 'bright' },
  { id: 'army-beetle', label: 'Army Beetle', species: 'beetle', tier: 'gold' },
  { id: 'army-prey', label: 'Captured Prey', species: 'seed', tier: 'coral' },
  { id: 'army-porter', label: 'Porter', species: 'worker', tier: 'gold' },
  { id: 'army-major', label: 'Major', species: 'soldier', tier: 'bright' },
  { id: 'army-grub', label: 'Grub', species: 'larva', tier: 'coral' },
  { id: 'army-cocoon', label: 'Cocoon', species: 'pupa', tier: 'bright' },
  { id: 'army-bridge', label: 'Ant Bridge', species: 'cluster', tier: 'gold' },
  { id: 'army-winged', label: 'Winged Male', species: 'winged', tier: 'coral' },
  { id: 'army-gyne', label: 'Gyne', species: 'winged', tier: 'gold' },
  { id: 'army-millipede', label: 'Millipede', species: 'millipede', tier: 'teal' },
  { id: 'army-guard', label: 'Flank Guard', species: 'soldier', tier: 'coral' },
  { id: 'army-dichthadiigyne', label: 'Dichthadiigyne', species: 'soldier', tier: 'gold' },
  { id: 'army-queen', label: 'Queen', species: 'queen', tier: 'gold' },
];

export const ANTHILL_ROSTER: Inhabitant[] = [
  ...biome('ant-black', BLACK),
  ...biome('ant-leaf', LEAF),
  ...biome('ant-fire', FIRE),
  ...biome('ant-carpenter', CARPENTER),
  ...biome('ant-army', ARMY),
];

export const ANTHILL_FREE_LIMIT = 3;
