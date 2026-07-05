---
name: new-worlds-design
description: Design decisions for the 3 new SoleUp worlds (Hive/Anthill/Garden) — niches, biomes, timer mechanics, animations
metadata:
  type: project
---

Founder approved building 3 new collectible worlds beyond the Aquarium, all **Pro-gated** (Aquarium stays the free world). Same `aquarium/` structure (definition + roster 5 biomes×24 + themes + View + CSS), registered in `WORLDS`.

**Core principle: each world is a REAL niche** (like the soleus science — credible, expandable). Collect creatures **+ real environment elements**. Colours confined to the world (like teal→aquarium); UI/brand stay orange.

**The 3 worlds + biomes (= real species/types):**
- 🐝 **Hive (Alveare):** biomes = real bee species — Honeybee → Bumblebee → Mason bee → Stingless bee → Honey Vault (endgame).
- 🐜 **Anthill (Formichiere):** biomes = real ant species — Black Garden → Leafcutter (+fungus) → Fire → Carpenter → Army (endgame).
- 🌱 **Garden (Giardino):** plants/flowers/trees ONLY. Biomes = garden types — Wild Meadow → Rose Garden → Cottage → Zen → Tropical Greenhouse.

**Timer mechanic must be PER-WORLD, never the aquarium's top-down cleaning band** (see [[CLAUDE.md]] gotcha #25): Hive = honey fills cells top→down; Anthill = global dark→light tint (no directional band), inhabitants emerge; Garden = sun arc (bottom-left→top→bottom-right) + ONLY flowers desaturated→vivid, fixed background (mostly meadow + thin sky strip with clouds, flowers only on the grass).

**Animations** (gotcha #26): travellers (legs/wings) cross the scene like fish; rooted/inert vibrate in place; each traveller faces its travel direction (flip only if drawn-orientation ≠ travel-dir; ants/larva drawn facing LEFT, bees/aphid RIGHT). SVG sub-parts (ant legs opposite-phase, bee wings, flower petals, tree foliage) animate with `transform-box: view-box`. Queen ant = unique drawing (crown + segmented gaster + wings), not a scaled worker.

**STATUS: all 3 worlds BUILT in code (typecheck clean shared+web+extension).** Files in `shared/src/worlds/{garden,anthill,hive}/` (definition/roster 120/themes 5/View/css), registered in `WORLDS`, `WorldType` extended, palettes in `biomeTierPalettes` (prefixed `garden-*`/`ant-*`/`hive-*`). Validated visually via `design/preview/{garden,anthill,hive}-check.html`.

**Integration DONE:** Pro-gating wired (`proOnly` on the 3 worlds + `isWorldUnlocked`/`accessibleWorlds`; server-side gate of `active_world` in both settings + sync routes); `WorldSelector.tsx` on /world; `AquariumWidget` renders `world.View`; `InhabitantIcon` draws any world's species; `getAppData.totalCompleted` is now PER-WORLD (+`totalCompletedAllWorlds`). Also fixed: onboarding now shows only on first login (/onboarding redirects to /dashboard if `disclaimerAccepted`). See [[CLAUDE.md]] "Nuovi mondi" section.
