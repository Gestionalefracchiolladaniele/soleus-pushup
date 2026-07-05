'use client';

import { tierPaletteFor, type Tier } from '../../design/tokens';
import type { Inhabitant, WorldViewProps } from '../types';
import './aquarium.css';

/**
 * SVG body for one inhabitant — shape from `species`, palette from its `tier`.
 * CONVENTION: every shape is drawn FACING RIGHT (head at the +x side, tail at -x).
 * The Swimmer flips it with scaleX(-1) when travelling right→left, so a fish
 * always faces its direction of travel (no more "swimming backwards").
 */
function speciesShape(species: string, p: { body: string; fin: string; accent: string }) {
  switch (species) {
    case 'jelly':
      return (
        <>
          <path d="M16 20a16 14 0 0132 0v3H16z" fill={p.body} opacity="0.92" />
          <path
            d="M18 23q3 14 0 20M26 23q1 16 0 22M38 23q-1 16 0 22M46 23q3 14 0 20"
            stroke={p.fin}
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            opacity="0.7"
          />
        </>
      );
    case 'seahorse':
      return (
        <>
          <path
            d="M30 8c-7 0-11 6-10 12 1 5 6 7 6 12s-5 6-5 10h6c0-3 4-5 4-10 0-6-5-8-5-12 0-3 2-5 5-5s5 2 5 6h6c0-9-6-13-12-13z"
            fill={p.body}
          />
          <circle cx="33" cy="13" r="1.6" fill={p.accent} />
        </>
      );
    case 'star':
      return <path d="M32 6l6 16 17 1-13 11 5 16-15-9-15 9 5-16-13-11 17-1z" fill={p.body} />;
    case 'turtle':
      return (
        <>
          <ellipse cx="30" cy="26" rx="18" ry="13" fill={p.body} />
          <path
            d="M30 14v24M16 26h28M20 17l20 18M40 17L20 35"
            stroke={p.accent}
            strokeWidth="1.6"
            opacity="0.5"
          />
          <circle cx="52" cy="22" r="5" fill={p.body} />
          <circle cx="53" cy="21" r="1.3" fill="#0A1F2B" />
        </>
      );
    case 'octopus':
      return (
        <>
          <path d="M20 18a12 11 0 0124 0v8H20z" fill={p.body} />
          <path
            d="M22 26q-3 12-7 14M30 27q0 14-2 16M38 27q0 14 2 16M44 26q3 12 7 14"
            stroke={p.body}
            strokeWidth="3.5"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="27" cy="20" r="1.6" fill="#0A1F2B" />
          <circle cx="37" cy="20" r="1.6" fill="#0A1F2B" />
        </>
      );
    case 'ray':
      return (
        <>
          <path d="M8 24q24-16 48 0-24 8-48 0z" fill={p.body} />
          <path d="M32 24l2 18" stroke={p.body} strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    case 'shark':
      return (
        <>
          <path d="M6 26q14-12 40-8c8 1 12 4 12 4s-4 3-12 4c-26 4-40-4-40 0z" fill={p.body} />
          <path d="M30 18l6-10 2 12z" fill={p.fin} />
          <path d="M6 26l-4 6 8-3z" fill={p.accent} />
          <circle cx="48" cy="24" r="1.6" fill="#0A1F2B" />
        </>
      );
    case 'spiky': // lionfish
      return (
        <>
          <ellipse cx="34" cy="24" rx="14" ry="9" fill={p.body} />
          <path
            d="M20 24q-8-8-14-6M20 24q-8 0-14 6M48 24q8-7 14-5M48 24q8 0 14 5"
            stroke={p.accent}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />
          <circle cx="42" cy="22" r="1.5" fill="#0A1F2B" />
        </>
      );
    case 'tall': // angelfish / betta — body bulges RIGHT, fins/tail trail LEFT
      return (
        <>
          <path d="M32 6c10 6 14 12 14 18s-4 12-14 18c-3-6-3-12-3-18s0-12 3-18z" fill={p.body} />
          <path
            d="M30 12q-12 4-16 12 8 3 16 0zM30 36q-12-4-16-12 8-3 16 0z"
            fill={p.fin}
            opacity="0.8"
          />
          <circle cx="40" cy="20" r="1.6" fill="#0A1F2B" />
        </>
      );
    case 'round': // goldfish / discus / puffer / tang — facing RIGHT
      return (
        <>
          <ellipse cx="34" cy="24" rx="16" ry="14" fill={p.body} />
          <path d="M20 24l-14-9v18z" fill={p.fin} />
          <circle cx="40" cy="20" r="2" fill="#0A1F2B" />
        </>
      );
    case 'long': // koi / clown loach
      return (
        <>
          <path d="M6 24q12-9 36-6c8 1 16 3 16 6s-8 5-16 6c-24 3-36-6-36-6z" fill={p.body} />
          <path d="M6 24l-2 6 7-3zM6 24l-2-6 7 3z" fill={p.fin} />
          <circle cx="48" cy="22" r="1.8" fill="#0A1F2B" />
        </>
      );
    case 'crab':
      return (
        <>
          <ellipse cx="32" cy="28" rx="15" ry="9" fill={p.body} />
          <path d="M20 26q-8-2-11-7M44 26q8-2 11-7" stroke={p.body} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M9 19l-4-3 5-1zM55 19l4-3-5-1z" fill={p.accent} />
          <path d="M22 34l-5 6M28 36l-2 7M36 36l2 7M42 34l5 6" stroke={p.body} strokeWidth="2" strokeLinecap="round" />
          <circle cx="27" cy="24" r="1.6" fill="#0A1F2B" />
          <circle cx="37" cy="24" r="1.6" fill="#0A1F2B" />
        </>
      );
    case 'eel':
      return (
        <>
          <path d="M4 24q10-10 18 0t18 0 16-1" stroke={p.body} strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M4 24q10-10 18 0t18 0 16-1" stroke={p.fin} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.5" />
          <circle cx="55" cy="22" r="1.6" fill="#0A1F2B" />
        </>
      );
    case 'swordfish':
      return (
        <>
          <path d="M14 24q12-8 30-5c6 1 10 3 10 5s-4 4-10 5c-18 3-30-5-30-5z" fill={p.body} />
          <path d="M54 24l10-1-10 3z" fill={p.accent} />
          <path d="M14 24l-6-2 2 4z" fill={p.fin} />
          <path d="M30 19l3-7 1 8z" fill={p.fin} />
          <circle cx="48" cy="22" r="1.6" fill="#0A1F2B" />
        </>
      );
    case 'sunfish': // mola — tall round disc with tiny fins
      return (
        <>
          <path d="M30 8c10 0 16 7 16 16s-6 16-16 16c-2 0-4 0-6-1 2-5 2-25 0-30 2-1 4-1 6-1z" fill={p.body} />
          <path d="M24 9q-10 2-12 15 6 2 12-1zM24 39q-10-2-12-15 6-2 12 1z" fill={p.fin} opacity="0.85" />
          <circle cx="38" cy="20" r="2" fill="#0A1F2B" />
        </>
      );
    case 'anglerfish': // round body + lantern on a stalk + toothy grin
      return (
        <>
          <ellipse cx="30" cy="26" rx="15" ry="13" fill={p.body} />
          <path d="M22 8q-1 8 4 12" stroke={p.accent} strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="22" cy="7" r="3.5" fill={p.fin} />
          <path d="M18 30l4-2 3 2 4-2 3 2" stroke="#0A1F2B" strokeWidth="1.4" fill="none" />
          <circle cx="33" cy="22" r="2" fill="#0A1F2B" />
          <path d="M44 26l8-5v10z" fill={p.fin} />
        </>
      );
    case 'lanternfish': // small with a row of glowing dots
      return (
        <>
          <ellipse cx="34" cy="24" rx="14" ry="8" fill={p.body} />
          <path d="M22 24l-10-6v12z" fill={p.fin} />
          <circle cx="26" cy="29" r="1.3" fill={p.fin} />
          <circle cx="32" cy="30" r="1.3" fill={p.fin} />
          <circle cx="38" cy="29" r="1.3" fill={p.fin} />
          <circle cx="42" cy="22" r="1.7" fill="#0A1F2B" />
        </>
      );
    case 'squid':
      return (
        <>
          <path d="M30 6q9 0 9 12v8H21v-8q0-12 9-12z" fill={p.body} />
          <path d="M30 8l3-3M30 8l-3-3" stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M24 26q-2 14-5 16M28 27q-1 15-2 17M32 27q1 15 2 17M36 26q2 14 5 16" stroke={p.body} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <circle cx="26" cy="18" r="1.8" fill="#0A1F2B" />
          <circle cx="34" cy="18" r="1.8" fill="#0A1F2B" />
        </>
      );
    case 'crownjelly': // dome + long frilled tentacles
      return (
        <>
          <path d="M14 22a16 12 0 0132 0q-4 4-8 1-4 4-8 0-4 4-8 0-4 3-8-1z" fill={p.body} opacity="0.92" />
          <path d="M18 24q4 18 2 22M26 25q1 19-1 23M34 25q-1 19 1 23M42 24q-4 18-2 22" stroke={p.fin} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.65" />
        </>
      );
    case 'urchin':
      return (
        <>
          <circle cx="32" cy="26" r="9" fill={p.body} />
          <path d="M32 26L32 8M32 26l13-9M32 26l16 4M32 26l13 13M32 26l-13-9M32 26l-16 4M32 26l-13 13M32 26L32 44" stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'crayfish': // lobster-ish: long body, big front claws, tail fan
      return (
        <>
          <path d="M20 24h22q5 0 5 4t-5 4H20q-4 0-4-4t4-4z" fill={p.body} />
          <path d="M47 28l8 3-8 3 4-3z" fill={p.fin} />
          <path d="M20 24q-8-3-12-9M20 32q-8 3-12 9" stroke={p.body} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M7 14l-4-3 6 1zM7 42l-4 3 6-1z" fill={p.accent} />
          <circle cx="40" cy="24" r="1.4" fill="#0A1F2B" />
        </>
      );
    case 'seal': // rounded body, flippers, whiskers
      return (
        <>
          <path d="M10 28q4-12 22-12 16 0 22 6 4 3 0 6-6 4-22 4-18 0-22-4z" fill={p.body} />
          <path d="M52 24q6-2 9 1-3 4-9 3z" fill={p.fin} />
          <path d="M14 32q-3 6-1 9 4-1 6-6z" fill={p.fin} />
          <circle cx="48" cy="22" r="2" fill="#0A1F2B" />
          <path d="M52 26h7M52 28h6" stroke={p.accent} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        </>
      );
    case 'penguin':
      return (
        <>
          <ellipse cx="30" cy="26" rx="13" ry="16" fill={p.body} />
          <ellipse cx="30" cy="28" rx="8" ry="12" fill={p.fin} />
          <path d="M30 22l5 3-5 3z" fill={p.accent} />
          <circle cx="27" cy="18" r="1.6" fill="#0A1F2B" />
          <circle cx="33" cy="18" r="1.6" fill="#0A1F2B" />
          <path d="M24 42l4 2M36 42l-4 2" stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'snail': // sea snail with a coiled shell
      return (
        <>
          <path d="M14 34q0-4 6-4h18q4 0 4 4z" fill={p.fin} />
          <circle cx="34" cy="22" r="13" fill={p.body} />
          <path d="M34 22a8 8 0 10-3 6 5 5 0 102-9" stroke={p.accent} strokeWidth="2" fill="none" />
          <path d="M14 30q-4-2-4-6M16 30q-3-3-2-7" stroke={p.body} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'small':
    default:
      // facing RIGHT: body, tail at the left (-x), eye at the right (+x)
      return (
        <>
          <ellipse cx="36" cy="24" rx="14" ry="10" fill={p.body} />
          <path d="M24 24l-12-7v14z" fill={p.fin} />
          <path
            d="M36 14q-4-4-8-3M36 34q-4 4-8 3"
            stroke={p.fin}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            opacity="0.6"
          />
          <circle cx="42" cy="21" r="1.8" fill="#0A1F2B" />
        </>
      );
  }
}

/** One real inhabitant swimming across the tank, drawn by its own species + tier. */
function Swimmer({
  inhabitant,
  index,
  s,
  themeId,
}: {
  inhabitant: Inhabitant;
  index: number;
  s: number;
  themeId?: string;
}) {
  // palette resolves per-biome: same tier renders a different hue per theme
  const p = tierPaletteFor(themeId, (inhabitant.tier as Tier) ?? 'teal');
  const dir = index % 2 === 0 ? 'lr' : 'rl';
  // spread fish across vertical lanes; vary speed/start so they don't clump
  const top = 18 + ((index * 17) % 60);
  const duration = 9 + ((index * 3) % 9);
  const delay = (index * 1.6) % 7;
  const sw = 38 * s;
  const sh = 28 * s;
  const name = inhabitant.nickname || inhabitant.label;
  return (
    <div
      className={`sf-swimmer sf-swimmer--${dir}`}
      style={{ top: `${top}%`, animationDuration: `${duration}s`, animationDelay: `${delay}s` }}
    >
      {/* floating name tag — kept OUTSIDE the flip so the text never mirrors */}
      {inhabitant.showName && name && (
        <span className="sf-nametag" style={{ fontSize: 9 * s }}>
          {name}
        </span>
      )}
      {/* shapes face right by convention; flip only when travelling right→left
          so every fish faces its direction of travel (never swims backwards) */}
      <div style={dir === 'rl' ? { transform: 'scaleX(-1)' } : undefined}>
        <div className="sf-bob" style={{ animationDuration: `${1.5 + (index % 3) * 0.3}s` }}>
          <svg width={sw} height={sh} viewBox="0 0 64 48" fill="none" aria-hidden="true">
            {speciesShape(inhabitant.species, p)}
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * Aquarium view — faithful to design/prototypes (Landing/Dashboard/World/Extension).
 * Hand-drawn SVG fish, light rays, bubbles, seagrass and a rocky floor.
 * Still renderer-agnostic via WorldViewProps:
 *  - clarity (0-1) sets resting murkiness
 *  - a session ('clean') clears the water TOP→DOWN with `progress`
 *  - 'feed' variant drops food from the top
 * The teal water palette lives ONLY here (brand stays orange).
 */
export function AquariumView({
  clarity,
  inhabitants,
  mode,
  progress,
  theme,
  sessionActive = false,
  size = 'dashboard',
  reducedMotion = false,
  rich = false,
}: WorldViewProps) {
  // How much of the tank (from the top) is clear right now, 0-1.
  //  - during a 'clean' session the timer's `progress` drives it from 0 (fully
  //    murky) and clears top→down as it ticks — the cleaning band IS the timer.
  //    Keyed off `sessionActive` (not progress > 0) so progress 0 means "all
  //    dirty, about to clear", with no jump from the resting clarity level.
  //  - at rest it reflects the user's real `clarity` (consistency), so a steady
  //    user sees mostly-clear water and an inconsistent one sees more murk.
  const clearedFromTop = mode === 'clean' && sessionActive ? progress : clarity;
  const cleaning = sessionActive && progress < 1;
  const count = inhabitants.length;

  // scale fish/rays/grass with the tank size
  const s = size === 'popup' ? 0.78 : size === 'hero' ? 1.2 : 1;

  // Theme/biome palette → CSS custom properties. The CSS reads these (with the
  // Home Tank values as fallbacks), so swapping theme repaints the whole tank
  // without any per-theme CSS. Renderer stays theme-agnostic.
  const themeVars = theme
    ? ({
        '--sf-bg-top': theme.palette.bgTop,
        '--sf-bg-mid': theme.palette.bgMid,
        '--sf-bg-bottom': theme.palette.bgBottom,
        '--sf-tint': theme.palette.tint,
        '--sf-ray': theme.palette.ray,
        '--sf-bubble': theme.palette.bubble,
        '--sf-decor-a-from': theme.palette.decorA[0],
        '--sf-decor-a-to': theme.palette.decorA[1],
        '--sf-decor-b-from': theme.palette.decorB[0],
        '--sf-decor-b-to': theme.palette.decorB[1],
        '--sf-floor': theme.palette.floor,
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      className={`sf-aquarium sf-aquarium--${size}`}
      data-mode={mode}
      data-cleaning={cleaning ? 'true' : 'false'}
      data-theme={theme?.id}
      style={themeVars}
      role="img"
      aria-label={`Aquarium${theme ? ` (${theme.label})` : ''}, ${Math.round(clarity * 100)}% clear, ${count} inhabitants`}
    >
      {/* breathing water tint */}
      <div className="sf-water" />

      {/* murky overlay that recedes from the top as it clears — feathered seam
          via a mask whose midpoint is the cleared fraction (no hard line) */}
      <div
        className="sf-murk"
        style={{ '--cleared': clearedFromTop } as React.CSSProperties}
      />

      {/* light rays */}
      <span className="sf-ray sf-ray--1" style={{ height: 110 * s }} aria-hidden="true" />
      <span className="sf-ray sf-ray--2" style={{ height: 80 * s }} aria-hidden="true" />
      {rich && (
        <span className="sf-ray sf-ray--3" style={{ height: 95 * s }} aria-hidden="true" />
      )}

      {/* feed mode: dispenser + falling pellets */}
      {mode === 'feed' && (
        <div className="sf-feed" aria-hidden="true">
          <div
            className="sf-feeder"
            style={{ '--fill': `${(1 - progress) * 100}%` } as React.CSSProperties}
          />
          {!reducedMotion &&
            [0, 1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className="sf-pellet"
                style={{ left: `${20 + i * 14}%`, animationDelay: `${i * 0.5}s` }}
              />
            ))}
        </div>
      )}

      {/* ── REAL inhabitants — each unlocked animal drawn by its own species + tier.
           Cap how many swim at once so a big collection stays calm/readable. ── */}
      {inhabitants.slice(0, size === 'popup' ? 6 : 12).map((inh, i) => (
        <Swimmer key={inh.id} inhabitant={inh} index={i} s={s} themeId={theme?.id} />
      ))}

      {/* bubbles (always a gentle few; more while cleaning) */}
      {!reducedMotion && (
        <>
          <span className="sf-bubble" style={{ left: '15%', bottom: 56, animationDuration: '3.5s' }} />
          <span
            className="sf-bubble"
            style={{ left: '57%', bottom: 62, animationDuration: '4.3s', animationDelay: '1.3s' }}
          />
          <span
            className="sf-bubble"
            style={{ left: '37%', bottom: 50, animationDuration: '5.1s', animationDelay: '2.8s' }}
          />
          {cleaning && (
            <span
              className="sf-bubble"
              style={{ left: '78%', bottom: 60, animationDuration: '2.6s', animationDelay: '0.5s' }}
            />
          )}
          {rich && (
            <>
              <span
                className="sf-bubble"
                style={{ left: '85%', bottom: 54, animationDuration: '4.7s', animationDelay: '0.9s' }}
              />
              <span
                className="sf-bubble"
                style={{ left: '27%', bottom: 58, animationDuration: '3.9s', animationDelay: '2.1s' }}
              />
            </>
          )}
        </>
      )}

      {/* biome-specific signature decor (coral, kelp, ice, vents…) + floor */}
      <BiomeDecor themeId={theme?.id} s={s} size={size} rich={rich} />
    </div>
  );
}

/**
 * Per-biome signature decor. Each biome draws its OWN scenery so it feels like a
 * place, not just a recolour: Home = coral + seagrass, Reef = fan coral + anemone
 * + shells, Kelp = tall swaying kelp, Frozen = ice slabs + hanging stalactites,
 * Abyss = a hydrothermal vent + glowing crystals. Colours still come from the
 * biome palette (`--sf-decor-*`/`--sf-floor`). In the mini popup we draw fewer.
 * World-agnostic in spirit: a future world adds its own branch.
 */
function BiomeDecor({
  themeId,
  s,
  size,
  rich,
}: {
  themeId?: string;
  s: number;
  size: 'popup' | 'dashboard' | 'hero';
  rich?: boolean;
}) {
  const popup = size === 'popup';
  const floor = (
    <div className="sf-floor" aria-hidden="true">
      <span className="sf-rock sf-rock--1" />
      <span className="sf-rock sf-rock--2" />
      <span className="sf-rock sf-rock--3" />
      {rich && <span className="sf-rock sf-rock--4" />}
    </div>
  );

  switch (themeId) {
    case 'reef':
      return (
        <>
          {/* fan corals */}
          <span className="sf-fan sf-fan--1" style={{ height: 56 * s }} aria-hidden="true" />
          {!popup && <span className="sf-fan sf-fan--2" style={{ height: 44 * s }} aria-hidden="true" />}
          {/* anemone (swaying tentacles) */}
          <span className="sf-anemone" style={{ height: 30 * s }} aria-hidden="true">
            <i /><i /><i /><i /><i />
          </span>
          {/* brain coral lumps + shell */}
          <span className="sf-coral sf-coral--a" style={{ width: 30 * s, height: 18 * s }} aria-hidden="true" />
          {!popup && <span className="sf-coral sf-coral--b" style={{ width: 22 * s, height: 14 * s }} aria-hidden="true" />}
          {floor}
        </>
      );
    case 'kelp':
      return (
        <>
          {/* tall swaying kelp stalks */}
          <span className="sf-kelp sf-kelp--1" style={{ height: 96 * s }} aria-hidden="true" />
          <span className="sf-kelp sf-kelp--2" style={{ height: 78 * s }} aria-hidden="true" />
          {!popup && <span className="sf-kelp sf-kelp--3" style={{ height: 110 * s }} aria-hidden="true" />}
          {!popup && <span className="sf-kelp sf-kelp--4" style={{ height: 64 * s }} aria-hidden="true" />}
          {/* a couple of low grasses for fill */}
          <span className="sf-grass sf-grass--2" style={{ height: 26 * s }} aria-hidden="true" />
          {floor}
        </>
      );
    case 'frozen':
      return (
        <>
          {/* hanging ice stalactites from the top */}
          <span className="sf-icicle sf-icicle--1" style={{ height: 34 * s }} aria-hidden="true" />
          {!popup && <span className="sf-icicle sf-icicle--2" style={{ height: 26 * s }} aria-hidden="true" />}
          {!popup && <span className="sf-icicle sf-icicle--3" style={{ height: 40 * s }} aria-hidden="true" />}
          {/* ice slabs on the floor (no plants under the ice) */}
          <span className="sf-ice sf-ice--1" style={{ width: 46 * s, height: 16 * s }} aria-hidden="true" />
          <span className="sf-ice sf-ice--2" style={{ width: 34 * s, height: 12 * s }} aria-hidden="true" />
          {!popup && <span className="sf-ice sf-ice--3" style={{ width: 40 * s, height: 14 * s }} aria-hidden="true" />}
          {floor}
        </>
      );
    case 'abyss':
      return (
        <>
          {/* hydrothermal vent puffing dark smoke */}
          <span className="sf-vent" style={{ height: 30 * s }} aria-hidden="true">
            <i /><i />
          </span>
          {/* glowing crystals */}
          <span className="sf-crystal sf-crystal--1" style={{ height: 26 * s }} aria-hidden="true" />
          <span className="sf-crystal sf-crystal--2" style={{ height: 18 * s }} aria-hidden="true" />
          {!popup && <span className="sf-crystal sf-crystal--3" style={{ height: 32 * s }} aria-hidden="true" />}
          {floor}
        </>
      );
    case 'home':
    default:
      return (
        <>
          {/* classic seagrass + coral */}
          <span className="sf-grass sf-grass--1" style={{ height: 48 * s }} aria-hidden="true" />
          <span className="sf-grass sf-grass--2" style={{ height: 30 * s }} aria-hidden="true" />
          <span className="sf-grass sf-grass--3" style={{ height: 54 * s }} aria-hidden="true" />
          <span className="sf-coral sf-coral--a" style={{ width: 26 * s, height: 16 * s }} aria-hidden="true" />
          {rich && (
            <>
              <span className="sf-grass sf-grass--4" style={{ height: 40 * s }} aria-hidden="true" />
              <span className="sf-grass sf-grass--5" style={{ height: 60 * s }} aria-hidden="true" />
            </>
          )}
          {floor}
        </>
      );
  }
}
