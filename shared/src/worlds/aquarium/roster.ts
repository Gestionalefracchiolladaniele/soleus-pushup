import type { Tier } from '../../design/tokens';
import type { Inhabitant } from '../types';

/**
 * Aquarium roster — FIVE biomes, each a complete collection of 24 inhabitants.
 * Thresholds are on the lifetime completed-exercise total and form ONE rising,
 * incremental scale ACROSS biomes: each biome's first threshold sits ABOVE the
 * point where the previous biome reaches 70% (its unlock gate, see themes.ts), so
 * when a new biome opens NONE of its inhabitants are already unlocked — it's a
 * clean run that gets a little harder each biome.
 *
 * Tuned so completing EVERYTHING ≈ 1400 exercises: ~6 months for an intensive
 * user (reminder every 30 min, ~15/work-day) and ~9 months for a relaxed one
 * (every 45 min, ~8/work-day), while a NEW biome appears within the first week or
 * two (Reef opens at ~92). Future worlds (hive/anthill) are the long-term endgame,
 * so the aquarium is meant to be finishable. The first 3 of each biome are free.
 *
 * Per-biome ladders (24 values each). The 17th value ≈ that biome's 70% gate,
 * and the NEXT biome's 1st value is just above it (no pre-unlocked inhabitants).
 * Species are varied within each biome and use a large SVG shape set so no two
 * inhabitants look identical.
 */
type Spec = { id: string; label: string; species: string; tier: Tier };

// 🐠 Home Tank — completes ~130; 70% gate (17th) at ~92 → opens Reef
const HOME_LADDER = [
  0, 3, 7, 12, 18, 24, 31, 38, 46, 54, 62, 70, 78, 84, 88, 90, 92, 100, 108, 116, 122, 126, 129, 130,
];
// 🐡 Tropical Reef — starts 140 (> Home's 70%), completes ~360; 70% at ~255
const REEF_LADDER = [
  140, 150, 161, 173, 185, 198, 211, 224, 237, 248, 255, 268, 282, 296, 310, 322, 334, 343, 350, 355, 358, 359, 360, 360,
];
// 🌿 Kelp Forest — starts 380, completes ~660; 70% at ~520
const KELP_LADDER = [
  380, 393, 407, 422, 437, 453, 469, 485, 501, 514, 520, 537, 553, 569, 585, 600, 614, 626, 636, 644, 650, 655, 658, 660,
];
// ❄️ Frozen Sea — starts 690, completes ~1050; 70% at ~880
const FROZEN_LADDER = [
  690, 706, 723, 741, 760, 780, 801, 823, 846, 868, 880, 905, 928, 950, 970, 988, 1004, 1018, 1030, 1039, 1045, 1048, 1050, 1050,
];
// 🪼 Deep Abyss — starts 1090, completes ~1400 (endgame)
const ABYSS_LADDER = [
  1090, 1106, 1123, 1141, 1160, 1180, 1201, 1223, 1246, 1268, 1288, 1308, 1326, 1342, 1356, 1368, 1378, 1386, 1392, 1396, 1398, 1399, 1400, 1400,
];

const LADDERS: Record<string, number[]> = {
  home: HOME_LADDER,
  reef: REEF_LADDER,
  kelp: KELP_LADDER,
  frozen: FROZEN_LADDER,
  abyss: ABYSS_LADDER,
};

/** Build a biome's 24 inhabitants from a spec list, applying that biome's ladder. */
function biome(themeId: string, specs: Spec[]): Inhabitant[] {
  const ladder = LADDERS[themeId] ?? HOME_LADDER;
  return specs.map((s, i) => ({
    id: s.id,
    label: s.label,
    species: s.species,
    tier: s.tier,
    threshold: ladder[i] ?? ladder[ladder.length - 1] ?? 0,
    themeId,
  }));
}

// 🐠 Home Tank — freshwater/community classics
const HOME: Spec[] = [
  { id: 'home-guppy', label: 'Guppy', species: 'small', tier: 'teal' },
  { id: 'home-neon', label: 'Neon Tetra', species: 'small', tier: 'bright' },
  { id: 'home-loach', label: 'Clown Loach', species: 'long', tier: 'coral' },
  { id: 'home-angel', label: 'Angelfish', species: 'tall', tier: 'bright' },
  { id: 'home-gold', label: 'Goldfish', species: 'round', tier: 'gold' },
  { id: 'home-snail', label: 'Mystery Snail', species: 'snail', tier: 'gold' },
  { id: 'home-betta', label: 'Betta', species: 'tall', tier: 'coral' },
  { id: 'home-cory', label: 'Corydoras', species: 'long', tier: 'teal' },
  { id: 'home-discus', label: 'Discus', species: 'round', tier: 'bright' },
  { id: 'home-shrimp', label: 'Cherry Shrimp', species: 'crayfish', tier: 'coral' },
  { id: 'home-pleco', label: 'Pleco', species: 'eel', tier: 'teal' },
  { id: 'home-molly', label: 'Molly', species: 'small', tier: 'gold' },
  { id: 'home-gourami', label: 'Gourami', species: 'tall', tier: 'teal' },
  { id: 'home-rasbora', label: 'Harlequin Rasbora', species: 'small', tier: 'coral' },
  { id: 'home-killifish', label: 'Killifish', species: 'long', tier: 'gold' },
  { id: 'home-swordtail', label: 'Swordtail', species: 'swordfish', tier: 'coral' },
  { id: 'home-puffer', label: 'Pea Puffer', species: 'round', tier: 'gold' },
  { id: 'home-axolotl', label: 'Axolotl', species: 'eel', tier: 'coral' },
  { id: 'home-danio', label: 'Zebra Danio', species: 'small', tier: 'bright' },
  { id: 'home-frog', label: 'Dwarf Frog', species: 'crab', tier: 'teal' },
  { id: 'home-koi', label: 'Koi', species: 'long', tier: 'gold' },
  { id: 'home-arowana', label: 'Arowana', species: 'swordfish', tier: 'bright' },
  { id: 'home-stingray', label: 'River Stingray', species: 'ray', tier: 'teal' },
  { id: 'home-dragon', label: 'Dragon Fish', species: 'spiky', tier: 'gold' },
];

// 🐡 Tropical Reef — vivid coral-reef life
const REEF: Spec[] = [
  { id: 'reef-clown', label: 'Clownfish', species: 'small', tier: 'coral' },
  { id: 'reef-tang', label: 'Blue Tang', species: 'round', tier: 'teal' },
  { id: 'reef-damsel', label: 'Damselfish', species: 'small', tier: 'bright' },
  { id: 'reef-wrasse', label: 'Fairy Wrasse', species: 'long', tier: 'coral' },
  { id: 'reef-parrot', label: 'Parrotfish', species: 'round', tier: 'gold' },
  { id: 'reef-butterfly', label: 'Butterflyfish', species: 'tall', tier: 'gold' },
  { id: 'reef-seahorse', label: 'Seahorse', species: 'seahorse', tier: 'gold' },
  { id: 'reef-starfish', label: 'Starfish', species: 'star', tier: 'coral' },
  { id: 'reef-lion', label: 'Lionfish', species: 'spiky', tier: 'coral' },
  { id: 'reef-crab', label: 'Hermit Crab', species: 'crab', tier: 'gold' },
  { id: 'reef-angel', label: 'Emperor Angelfish', species: 'tall', tier: 'bright' },
  { id: 'reef-trigger', label: 'Triggerfish', species: 'round', tier: 'teal' },
  { id: 'reef-moray', label: 'Moray Eel', species: 'eel', tier: 'gold' },
  { id: 'reef-urchin', label: 'Sea Urchin', species: 'urchin', tier: 'coral' },
  { id: 'reef-puffer', label: 'Porcupine Puffer', species: 'round', tier: 'gold' },
  { id: 'reef-napoleon', label: 'Napoleon Wrasse', species: 'tall', tier: 'teal' },
  { id: 'reef-jelly', label: 'Reef Jelly', species: 'jelly', tier: 'bright' },
  { id: 'reef-octo', label: 'Reef Octopus', species: 'octopus', tier: 'coral' },
  { id: 'reef-turtle', label: 'Green Turtle', species: 'turtle', tier: 'teal' },
  { id: 'reef-mantis', label: 'Mantis Shrimp', species: 'crayfish', tier: 'bright' },
  { id: 'reef-manta', label: 'Reef Manta', species: 'ray', tier: 'bright' },
  { id: 'reef-sailfish', label: 'Sailfish', species: 'swordfish', tier: 'gold' },
  { id: 'reef-shark', label: 'Reef Shark', species: 'shark', tier: 'teal' },
  { id: 'reef-whaleshark', label: 'Whale Shark', species: 'shark', tier: 'bright' },
];

// 🌿 Kelp Forest — temperate coastal forest dwellers
const KELP: Spec[] = [
  { id: 'kelp-sardine', label: 'Sardine', species: 'small', tier: 'bright' },
  { id: 'kelp-perch', label: 'Kelp Perch', species: 'round', tier: 'teal' },
  { id: 'kelp-garibaldi', label: 'Garibaldi', species: 'round', tier: 'coral' },
  { id: 'kelp-rockfish', label: 'Rockfish', species: 'long', tier: 'coral' },
  { id: 'kelp-snail', label: 'Turban Snail', species: 'snail', tier: 'gold' },
  { id: 'kelp-leafy', label: 'Leafy Seadragon', species: 'seahorse', tier: 'gold' },
  { id: 'kelp-senorita', label: 'Señorita Fish', species: 'long', tier: 'teal' },
  { id: 'kelp-star', label: 'Bat Star', species: 'star', tier: 'coral' },
  { id: 'kelp-urchin', label: 'Purple Urchin', species: 'urchin', tier: 'bright' },
  { id: 'kelp-crab', label: 'Kelp Crab', species: 'crab', tier: 'teal' },
  { id: 'kelp-lobster', label: 'Spiny Lobster', species: 'crayfish', tier: 'coral' },
  { id: 'kelp-cabezon', label: 'Cabezon', species: 'spiky', tier: 'gold' },
  { id: 'kelp-jelly', label: 'Moon Jelly', species: 'jelly', tier: 'bright' },
  { id: 'kelp-octo', label: 'Giant Octopus', species: 'octopus', tier: 'coral' },
  { id: 'kelp-bass', label: 'Kelp Bass', species: 'round', tier: 'teal' },
  { id: 'kelp-eel', label: 'Wolf Eel', species: 'eel', tier: 'gold' },
  { id: 'kelp-ray', label: 'Bat Ray', species: 'ray', tier: 'teal' },
  { id: 'kelp-otter', label: 'Sea Otter', species: 'seal', tier: 'gold' },
  { id: 'kelp-seal', label: 'Harbor Seal', species: 'seal', tier: 'bright' },
  { id: 'kelp-turtle', label: 'Loggerhead', species: 'turtle', tier: 'teal' },
  { id: 'kelp-leopard', label: 'Leopard Shark', species: 'shark', tier: 'gold' },
  { id: 'kelp-mola', label: 'Ocean Sunfish', species: 'sunfish', tier: 'bright' },
  { id: 'kelp-seabass', label: 'Giant Sea Bass', species: 'round', tier: 'coral' },
  { id: 'kelp-sealion', label: 'Sea Lion', species: 'seal', tier: 'teal' },
];

// ❄️ Frozen Sea — Arctic / polar
const FROZEN: Spec[] = [
  { id: 'frozen-capelin', label: 'Capelin', species: 'small', tier: 'bright' },
  { id: 'frozen-cod', label: 'Arctic Cod', species: 'long', tier: 'teal' },
  { id: 'frozen-herring', label: 'Polar Herring', species: 'small', tier: 'bright' },
  { id: 'frozen-snailfish', label: 'Snailfish', species: 'snail', tier: 'coral' },
  { id: 'frozen-icefish', label: 'Icefish', species: 'long', tier: 'bright' },
  { id: 'frozen-eelpout', label: 'Eelpout', species: 'eel', tier: 'teal' },
  { id: 'frozen-jelly', label: 'Arctic Jelly', species: 'crownjelly', tier: 'gold' },
  { id: 'frozen-krill', label: 'Krill Swarm', species: 'crayfish', tier: 'coral' },
  { id: 'frozen-urchin', label: 'Polar Urchin', species: 'urchin', tier: 'teal' },
  { id: 'frozen-skate', label: 'Arctic Skate', species: 'ray', tier: 'bright' },
  { id: 'frozen-star', label: 'Sun Star', species: 'star', tier: 'gold' },
  { id: 'frozen-halibut', label: 'Halibut', species: 'sunfish', tier: 'teal' },
  { id: 'frozen-penguin', label: 'Penguin', species: 'penguin', tier: 'bright' },
  { id: 'frozen-seal', label: 'Ringed Seal', species: 'seal', tier: 'bright' },
  { id: 'frozen-leopardseal', label: 'Leopard Seal', species: 'seal', tier: 'gold' },
  { id: 'frozen-walrus', label: 'Walrus', species: 'seal', tier: 'coral' },
  { id: 'frozen-lionsmane', label: "Lion's Mane Jelly", species: 'jelly', tier: 'coral' },
  { id: 'frozen-greenland', label: 'Greenland Shark', species: 'shark', tier: 'teal' },
  { id: 'frozen-beluga', label: 'Beluga', species: 'shark', tier: 'bright' },
  { id: 'frozen-narwhal', label: 'Narwhal', species: 'swordfish', tier: 'bright' },
  { id: 'frozen-orca', label: 'Orca', species: 'shark', tier: 'teal' },
  { id: 'frozen-bowhead', label: 'Bowhead Whale', species: 'shark', tier: 'gold' },
  { id: 'frozen-bear', label: 'Polar Bear', species: 'seal', tier: 'bright' },
  { id: 'frozen-bluewhale', label: 'Blue Whale', species: 'shark', tier: 'coral' },
];

// 🪼 Deep Abyss — bioluminescent deep-sea
const ABYSS: Spec[] = [
  { id: 'abyss-lantern', label: 'Lanternfish', species: 'lanternfish', tier: 'gold' },
  { id: 'abyss-bristle', label: 'Bristlemouth', species: 'small', tier: 'bright' },
  { id: 'abyss-hatchet', label: 'Hatchetfish', species: 'tall', tier: 'bright' },
  { id: 'abyss-viper', label: 'Viperfish', species: 'spiky', tier: 'teal' },
  { id: 'abyss-dragon', label: 'Dragonfish', species: 'eel', tier: 'gold' },
  { id: 'abyss-angler', label: 'Anglerfish', species: 'anglerfish', tier: 'coral' },
  { id: 'abyss-snail', label: 'Abyssal Snail', species: 'snail', tier: 'bright' },
  { id: 'abyss-urchin', label: 'Glass Urchin', species: 'urchin', tier: 'teal' },
  { id: 'abyss-crab', label: 'Yeti Crab', species: 'crab', tier: 'bright' },
  { id: 'abyss-star', label: 'Brittle Star', species: 'star', tier: 'gold' },
  { id: 'abyss-comb', label: 'Comb Jelly', species: 'crownjelly', tier: 'bright' },
  { id: 'abyss-siphon', label: 'Siphonophore', species: 'eel', tier: 'coral' },
  { id: 'abyss-glowsquid', label: 'Glowing Squid', species: 'squid', tier: 'teal' },
  { id: 'abyss-vampire', label: 'Vampire Squid', species: 'octopus', tier: 'bright' },
  { id: 'abyss-dumbo', label: 'Dumbo Octopus', species: 'octopus', tier: 'gold' },
  { id: 'abyss-gulper', label: 'Gulper Eel', species: 'eel', tier: 'coral' },
  { id: 'abyss-tripod', label: 'Tripod Fish', species: 'long', tier: 'teal' },
  { id: 'abyss-frillshark', label: 'Frilled Shark', species: 'eel', tier: 'gold' },
  { id: 'abyss-jelly', label: 'Crown Jelly', species: 'jelly', tier: 'bright' },
  { id: 'abyss-ray', label: 'Abyssal Ray', species: 'ray', tier: 'teal' },
  { id: 'abyss-coelacanth', label: 'Coelacanth', species: 'round', tier: 'gold' },
  { id: 'abyss-spider', label: 'Sea Spider', species: 'crayfish', tier: 'bright' },
  { id: 'abyss-isopod', label: 'Giant Isopod', species: 'crab', tier: 'coral' },
  { id: 'abyss-leviathan', label: 'Leviathan', species: 'shark', tier: 'bright' },
];

export const AQUARIUM_ROSTER: Inhabitant[] = [
  ...biome('home', HOME),
  ...biome('reef', REEF),
  ...biome('kelp', KELP),
  ...biome('frozen', FROZEN),
  ...biome('abyss', ABYSS),
];

/** Number of inhabitants available on the free plan (per biome). */
export const FREE_INHABITANT_LIMIT = 3;
