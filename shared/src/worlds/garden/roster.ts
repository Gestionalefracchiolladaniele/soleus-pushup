import type { Tier } from '../../design/tokens';
import type { Inhabitant } from '../types';

/**
 * GARDEN roster — FIVE biomes, each a complete collection of 24 plants. Thresholds
 * are on the lifetime completed-exercise total and form ONE rising scale ACROSS
 * biomes (same shape as the aquarium): each biome's first threshold sits ABOVE the
 * point where the previous biome hits 70% (its unlock gate), so a freshly opened
 * biome shows NONE of its plants pre-unlocked — a clean run.
 *
 * Plants only (flowers/herbs/shrubs/trees) — no animals (Principio-faro: the
 * Garden is the plant world). Species map to ~16 reusable SVG silhouettes in
 * GardenView; colour comes from the biome palette via `tierPaletteFor`.
 */
type Spec = { id: string; label: string; species: string; tier: Tier };

// 🌼 Wild Meadow — completes ~130; 70% gate (17th) ≈ 92 → opens Rose Garden
const MEADOW_LADDER = [
  0, 3, 7, 12, 18, 24, 31, 38, 46, 54, 62, 70, 78, 84, 88, 90, 92, 100, 108, 116, 122, 126, 129, 130,
];
// 🌹 Rose Garden — starts 140, completes ~360; 70% ≈ 255
const ROSE_LADDER = [
  140, 150, 161, 173, 185, 198, 211, 224, 237, 248, 255, 268, 282, 296, 310, 322, 334, 343, 350, 355, 358, 359, 360, 360,
];
// 🏡 Cottage Garden — starts 380, completes ~660; 70% ≈ 520
const COTTAGE_LADDER = [
  380, 393, 407, 422, 437, 453, 469, 485, 501, 514, 520, 537, 553, 569, 585, 600, 614, 626, 636, 644, 650, 655, 658, 660,
];
// 🍵 Zen Garden — starts 690, completes ~1050; 70% ≈ 880
const ZEN_LADDER = [
  690, 706, 723, 741, 760, 780, 801, 823, 846, 868, 880, 905, 928, 950, 970, 988, 1004, 1018, 1030, 1039, 1045, 1048, 1050, 1050,
];
// 🌴 Tropical Greenhouse — starts 1090, completes ~1400 (endgame)
const TROPICAL_LADDER = [
  1090, 1106, 1123, 1141, 1160, 1180, 1201, 1223, 1246, 1268, 1288, 1308, 1326, 1342, 1356, 1368, 1378, 1386, 1392, 1396, 1398, 1399, 1400, 1400,
];

const LADDERS: Record<string, number[]> = {
  'garden-meadow': MEADOW_LADDER,
  'garden-rose': ROSE_LADDER,
  'garden-cottage': COTTAGE_LADDER,
  'garden-zen': ZEN_LADDER,
  'garden-tropical': TROPICAL_LADDER,
};

function biome(themeId: string, specs: Spec[]): Inhabitant[] {
  const ladder = LADDERS[themeId] ?? MEADOW_LADDER;
  return specs.map((s, i) => ({
    id: s.id,
    label: s.label,
    species: s.species,
    tier: s.tier,
    threshold: ladder[i] ?? ladder[ladder.length - 1] ?? 0,
    themeId,
  }));
}

// 🌼 Wild Meadow — field flowers, grasses, clover
const MEADOW: Spec[] = [
  { id: 'meadow-daisy', label: 'Daisy', species: 'daisy', tier: 'bright' },
  { id: 'meadow-buttercup', label: 'Buttercup', species: 'buttercup', tier: 'gold' },
  { id: 'meadow-clover', label: 'Clover', species: 'clover', tier: 'teal' },
  { id: 'meadow-cornflower', label: 'Cornflower', species: 'bluebell', tier: 'coral' },
  { id: 'meadow-poppy', label: 'Poppy', species: 'poppy', tier: 'gold' },
  { id: 'meadow-dandelion', label: 'Dandelion', species: 'dandelion', tier: 'gold' },
  { id: 'meadow-grass', label: 'Wild Grass', species: 'grass', tier: 'teal' },
  { id: 'meadow-bluebell', label: 'Bluebell', species: 'bluebell', tier: 'coral' },
  { id: 'meadow-cosmos', label: 'Cosmos', species: 'daisy', tier: 'coral' },
  { id: 'meadow-chamomile', label: 'Chamomile', species: 'daisy', tier: 'gold' },
  { id: 'meadow-fern', label: 'Meadow Fern', species: 'fern', tier: 'teal' },
  { id: 'meadow-thistle', label: 'Thistle', species: 'thistle', tier: 'coral' },
  { id: 'meadow-buttonbush', label: 'Button Bush', species: 'bush', tier: 'teal' },
  { id: 'meadow-aster', label: 'Aster', species: 'daisy', tier: 'coral' },
  { id: 'meadow-marigold', label: 'Marigold', species: 'poppy', tier: 'gold' },
  { id: 'meadow-vetch', label: 'Vetch', species: 'clover', tier: 'coral' },
  { id: 'meadow-foxglove', label: 'Foxglove', species: 'spire', tier: 'coral' },
  { id: 'meadow-yarrow', label: 'Yarrow', species: 'umbel', tier: 'bright' },
  { id: 'meadow-poppy-red', label: 'Field Poppy', species: 'poppy', tier: 'coral' },
  { id: 'meadow-cowslip', label: 'Cowslip', species: 'umbel', tier: 'gold' },
  { id: 'meadow-bramble', label: 'Bramble', species: 'bush', tier: 'coral' },
  { id: 'meadow-oak', label: 'Young Oak', species: 'tree', tier: 'teal' },
  { id: 'meadow-willow', label: 'Willow Sapling', species: 'tree', tier: 'bright' },
  { id: 'meadow-sunflower', label: 'Wild Sunflower', species: 'sunflower', tier: 'gold' },
];

// 🌹 Rose Garden — roses, peonies, formal blooms
const ROSE: Spec[] = [
  { id: 'rose-pink', label: 'Pink Rose', species: 'rose', tier: 'bright' },
  { id: 'rose-red', label: 'Red Rose', species: 'rose', tier: 'gold' },
  { id: 'rose-bud', label: 'Rose Bud', species: 'bud', tier: 'bright' },
  { id: 'rose-peony', label: 'Peony', species: 'peony', tier: 'bright' },
  { id: 'rose-tulip', label: 'Tulip', species: 'tulip', tier: 'gold' },
  { id: 'rose-dahlia', label: 'Dahlia', species: 'dahlia', tier: 'coral' },
  { id: 'rose-camellia', label: 'Camellia', species: 'rose', tier: 'bright' },
  { id: 'rose-hedge', label: 'Box Hedge', species: 'bush', tier: 'teal' },
  { id: 'rose-burgundy', label: 'Burgundy Rose', species: 'rose', tier: 'coral' },
  { id: 'rose-ranunculus', label: 'Ranunculus', species: 'peony', tier: 'gold' },
  { id: 'rose-anemone', label: 'Anemone', species: 'daisy', tier: 'bright' },
  { id: 'rose-foxtail', label: 'Foxtail Lily', species: 'spire', tier: 'gold' },
  { id: 'rose-climber', label: 'Climbing Rose', species: 'climber', tier: 'bright' },
  { id: 'rose-gardenia', label: 'Gardenia', species: 'rose', tier: 'bright' },
  { id: 'rose-iris', label: 'Iris', species: 'iris', tier: 'coral' },
  { id: 'rose-lily', label: 'Lily', species: 'lily', tier: 'bright' },
  { id: 'rose-snapdragon', label: 'Snapdragon', species: 'spire', tier: 'coral' },
  { id: 'rose-carnation', label: 'Carnation', species: 'dahlia', tier: 'bright' },
  { id: 'rose-magnolia', label: 'Magnolia', species: 'tree', tier: 'bright' },
  { id: 'rose-wisteria', label: 'Wisteria', species: 'wisteria', tier: 'coral' },
  { id: 'rose-topiary', label: 'Topiary', species: 'bush', tier: 'teal' },
  { id: 'rose-arch', label: 'Rose Arch', species: 'climber', tier: 'gold' },
  { id: 'rose-fountain-fern', label: 'Fountain Fern', species: 'fern', tier: 'teal' },
  { id: 'rose-standard', label: 'Standard Rose', species: 'rose', tier: 'coral' },
];

// 🏡 Cottage Garden — sunflowers, lavender, hollyhocks, herbs
const COTTAGE: Spec[] = [
  { id: 'cottage-sunflower', label: 'Sunflower', species: 'sunflower', tier: 'gold' },
  { id: 'cottage-lavender', label: 'Lavender', species: 'lavender', tier: 'bright' },
  { id: 'cottage-hollyhock', label: 'Hollyhock', species: 'spire', tier: 'coral' },
  { id: 'cottage-hydrangea', label: 'Hydrangea', species: 'pompom', tier: 'bright' },
  { id: 'cottage-daisy', label: 'Shasta Daisy', species: 'daisy', tier: 'teal' },
  { id: 'cottage-sage', label: 'Sage', species: 'bush', tier: 'teal' },
  { id: 'cottage-cosmos', label: 'Cosmos', species: 'daisy', tier: 'coral' },
  { id: 'cottage-delphinium', label: 'Delphinium', species: 'spire', tier: 'coral' },
  { id: 'cottage-marigold', label: 'Marigold', species: 'poppy', tier: 'gold' },
  { id: 'cottage-zinnia', label: 'Zinnia', species: 'dahlia', tier: 'coral' },
  { id: 'cottage-thyme', label: 'Creeping Thyme', species: 'clover', tier: 'bright' },
  { id: 'cottage-rosemary', label: 'Rosemary', species: 'bush', tier: 'teal' },
  { id: 'cottage-poppy', label: 'Iceland Poppy', species: 'poppy', tier: 'gold' },
  { id: 'cottage-snapdragon', label: 'Snapdragon', species: 'spire', tier: 'bright' },
  { id: 'cottage-foxglove', label: 'Foxglove', species: 'spire', tier: 'coral' },
  { id: 'cottage-sweetpea', label: 'Sweet Pea', species: 'climber', tier: 'bright' },
  { id: 'cottage-lupine', label: 'Lupine', species: 'spire', tier: 'bright' },
  { id: 'cottage-allium', label: 'Allium', species: 'pompom', tier: 'coral' },
  { id: 'cottage-nasturtium', label: 'Nasturtium', species: 'poppy', tier: 'gold' },
  { id: 'cottage-honeysuckle', label: 'Honeysuckle', species: 'climber', tier: 'gold' },
  { id: 'cottage-apple', label: 'Apple Tree', species: 'tree', tier: 'coral' },
  { id: 'cottage-pear', label: 'Pear Tree', species: 'tree', tier: 'teal' },
  { id: 'cottage-fennel', label: 'Fennel', species: 'umbel', tier: 'gold' },
  { id: 'cottage-dahlia', label: 'Cafe Dahlia', species: 'dahlia', tier: 'bright' },
];

// 🍵 Zen Garden — cherry, maple, bonsai, moss, bamboo
const ZEN: Spec[] = [
  { id: 'zen-cherry', label: 'Cherry Blossom', species: 'tree', tier: 'bright' },
  { id: 'zen-moss', label: 'Moss Mound', species: 'moss', tier: 'teal' },
  { id: 'zen-bonsai', label: 'Bonsai', species: 'bonsai', tier: 'teal' },
  { id: 'zen-maple', label: 'Red Maple', species: 'tree', tier: 'coral' },
  { id: 'zen-bamboo', label: 'Bamboo', species: 'bamboo', tier: 'teal' },
  { id: 'zen-azalea', label: 'Azalea', species: 'bush', tier: 'bright' },
  { id: 'zen-iris', label: 'Water Iris', species: 'iris', tier: 'bright' },
  { id: 'zen-lotus', label: 'Lotus', species: 'lotus', tier: 'bright' },
  { id: 'zen-camellia', label: 'Camellia', species: 'rose', tier: 'bright' },
  { id: 'zen-fern', label: 'Tassel Fern', species: 'fern', tier: 'teal' },
  { id: 'zen-pine', label: 'Black Pine', species: 'bonsai', tier: 'teal' },
  { id: 'zen-wisteria', label: 'Wisteria', species: 'wisteria', tier: 'bright' },
  { id: 'zen-peony', label: 'Tree Peony', species: 'peony', tier: 'bright' },
  { id: 'zen-chrysanthemum', label: 'Chrysanthemum', species: 'pompom', tier: 'gold' },
  { id: 'zen-juniper', label: 'Juniper', species: 'bonsai', tier: 'teal' },
  { id: 'zen-maple-gold', label: 'Golden Maple', species: 'tree', tier: 'gold' },
  { id: 'zen-hosta', label: 'Hosta', species: 'bush', tier: 'teal' },
  { id: 'zen-orchid', label: 'Ground Orchid', species: 'orchid', tier: 'bright' },
  { id: 'zen-grass', label: 'Mondo Grass', species: 'grass', tier: 'teal' },
  { id: 'zen-acer', label: 'Lace Acer', species: 'tree', tier: 'coral' },
  { id: 'zen-stone-lotus', label: 'Stone Lotus', species: 'lotus', tier: 'gold' },
  { id: 'zen-cloud-pine', label: 'Cloud Pine', species: 'bonsai', tier: 'teal' },
  { id: 'zen-weeping-cherry', label: 'Weeping Cherry', species: 'tree', tier: 'bright' },
  { id: 'zen-sacred-lotus', label: 'Sacred Lotus', species: 'lotus', tier: 'bright' },
];

// 🌴 Tropical Greenhouse — orchids, ferns, exotics, carnivores
const TROPICAL: Spec[] = [
  { id: 'tropical-orchid', label: 'Orchid', species: 'orchid', tier: 'bright' },
  { id: 'tropical-fern', label: 'Tree Fern', species: 'fern', tier: 'teal' },
  { id: 'tropical-monstera', label: 'Monstera', species: 'monstera', tier: 'teal' },
  { id: 'tropical-heliconia', label: 'Heliconia', species: 'heliconia', tier: 'gold' },
  { id: 'tropical-hibiscus', label: 'Hibiscus', species: 'hibiscus', tier: 'coral' },
  { id: 'tropical-bird', label: 'Bird of Paradise', species: 'heliconia', tier: 'coral' },
  { id: 'tropical-bromeliad', label: 'Bromeliad', species: 'bromeliad', tier: 'coral' },
  { id: 'tropical-palm', label: 'Palm', species: 'palm', tier: 'teal' },
  { id: 'tropical-anthurium', label: 'Anthurium', species: 'hibiscus', tier: 'coral' },
  { id: 'tropical-pitcher', label: 'Pitcher Plant', species: 'pitcher', tier: 'teal' },
  { id: 'tropical-venus', label: 'Venus Flytrap', species: 'flytrap', tier: 'teal' },
  { id: 'tropical-plumeria', label: 'Plumeria', species: 'daisy', tier: 'gold' },
  { id: 'tropical-vanda', label: 'Vanda Orchid', species: 'orchid', tier: 'bright' },
  { id: 'tropical-philodendron', label: 'Philodendron', species: 'monstera', tier: 'teal' },
  { id: 'tropical-protea', label: 'Protea', species: 'pompom', tier: 'coral' },
  { id: 'tropical-ginger', label: 'Torch Ginger', species: 'heliconia', tier: 'coral' },
  { id: 'tropical-passion', label: 'Passion Flower', species: 'daisy', tier: 'bright' },
  { id: 'tropical-fern-stag', label: 'Staghorn Fern', species: 'fern', tier: 'teal' },
  { id: 'tropical-calathea', label: 'Calathea', species: 'monstera', tier: 'coral' },
  { id: 'tropical-frangipani', label: 'Frangipani', species: 'daisy', tier: 'gold' },
  { id: 'tropical-banana', label: 'Banana Plant', species: 'palm', tier: 'teal' },
  { id: 'tropical-cattleya', label: 'Cattleya Orchid', species: 'orchid', tier: 'bright' },
  { id: 'tropical-jade-vine', label: 'Jade Vine', species: 'wisteria', tier: 'teal' },
  { id: 'tropical-corpse', label: 'Titan Arum', species: 'pitcher', tier: 'coral' },
];

export const GARDEN_ROSTER: Inhabitant[] = [
  ...biome('garden-meadow', MEADOW),
  ...biome('garden-rose', ROSE),
  ...biome('garden-cottage', COTTAGE),
  ...biome('garden-zen', ZEN),
  ...biome('garden-tropical', TROPICAL),
];

/** Number of plants available before the per-biome Pro gate kicks in. */
export const GARDEN_FREE_LIMIT = 3;
