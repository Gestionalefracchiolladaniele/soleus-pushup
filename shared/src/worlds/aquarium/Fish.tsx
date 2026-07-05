import type { CSSProperties } from 'react';
import { tierPaletteFor, type Tier } from '../../design/tokens';

/**
 * Illustrated, soft aquarium inhabitant. Pure SVG so it scales crisply at any
 * size (popup → hero) and stays light. Shape varies by `species`, palette by `tier`.
 */
export interface FishProps {
  species: string;
  tier: Tier;
  /** biome id → per-biome palette (same tier, different hue per theme) */
  themeId?: string;
  /** 0-1 horizontal lane position */
  x?: number;
  /** 0-1 vertical lane position */
  y?: number;
  /** swim speed multiplier (faster when water is clear) */
  speed?: number;
  size?: number;
  reducedMotion?: boolean;
  /** entering/unlock animation */
  entering?: boolean;
}

export function Fish({
  species,
  tier,
  themeId,
  x = 0.5,
  y = 0.5,
  speed = 1,
  size = 48,
  reducedMotion = false,
  entering = false,
}: FishProps) {
  const p = tierPaletteFor(themeId, tier);
  const dur = reducedMotion ? 0 : Math.max(6, 16 / Math.max(0.2, speed));

  const style: CSSProperties = {
    left: `${x * 100}%`,
    top: `${y * 100}%`,
    width: size,
    height: size,
    // each fish gets its own swim cycle + bob, paused under reduced motion
    animation: reducedMotion
      ? 'none'
      : `sf-swim ${dur}s ease-in-out infinite alternate, sf-bob ${dur * 0.6}s ease-in-out infinite`,
  };

  return (
    <div
      className={`sf-fish${entering ? ' sf-fish--entering' : ''}`}
      style={style}
      data-species={species}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 48" width={size} height={size}>
        {renderSpecies(species, p)}
      </svg>
    </div>
  );
}

function renderSpecies(species: string, p: { body: string; fin: string; accent: string }) {
  const glow = (
    <defs>
      <radialGradient id={`g-${p.body.slice(1)}`} cx="40%" cy="35%" r="70%">
        <stop offset="0%" stopColor={p.fin} />
        <stop offset="100%" stopColor={p.body} />
      </radialGradient>
    </defs>
  );
  const fill = `url(#g-${p.body.slice(1)})`;

  switch (species) {
    case 'jelly':
      return (
        <>
          {glow}
          <path d="M16 20a16 14 0 0132 0v3H16z" fill={fill} opacity="0.92" />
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
          {glow}
          <path
            d="M30 8c-7 0-11 6-10 12 1 5 6 7 6 12s-5 6-5 10h6c0-3 4-5 4-10 0-6-5-8-5-12 0-3 2-5 5-5s5 2 5 6h6c0-9-6-13-12-13z"
            fill={fill}
          />
          <circle cx="33" cy="13" r="1.6" fill={p.accent} />
        </>
      );
    case 'star':
      return (
        <>
          {glow}
          <path d="M32 6l6 16 17 1-13 11 5 16-15-9-15 9 5-16-13-11 17-1z" fill={fill} />
        </>
      );
    case 'turtle':
      return (
        <>
          {glow}
          <ellipse cx="30" cy="26" rx="18" ry="13" fill={fill} />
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
          {glow}
          <path d="M20 18a12 11 0 0124 0v8H20z" fill={fill} />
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
          {glow}
          <path d="M8 24q24-16 48 0-24 8-48 0z" fill={fill} />
          <path d="M32 24l2 18" stroke={p.body} strokeWidth="2.5" strokeLinecap="round" />
        </>
      );
    case 'shark':
      return (
        <>
          {glow}
          <path d="M6 26q14-12 40-8c8 1 12 4 12 4s-4 3-12 4c-26 4-40-4-40 0z" fill={fill} />
          <path d="M30 18l6-10 2 12z" fill={p.body} />
          <path d="M6 26l-4 6 8-3z" fill={p.accent} />
          <circle cx="48" cy="24" r="1.6" fill="#0A1F2B" />
        </>
      );
    case 'spiky': // lionfish
      return (
        <>
          {glow}
          <ellipse cx="34" cy="24" rx="14" ry="9" fill={fill} />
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
    case 'tall': // angelfish / betta
      return (
        <>
          {glow}
          <path d="M32 6c10 6 14 12 14 18s-4 12-14 18c-3-6-3-12-3-18s0-12 3-18z" fill={fill} />
          <path
            d="M30 12q-12 4-16 12 8 3 16 0zM30 36q-12-4-16-12 8-3 16 0z"
            fill={p.fin}
            opacity="0.8"
          />
          <circle cx="33" cy="20" r="1.6" fill="#0A1F2B" />
        </>
      );
    case 'round': // goldfish / discus / puffer / tang
      return (
        <>
          {glow}
          <ellipse cx="30" cy="24" rx="16" ry="14" fill={fill} />
          <path d="M44 24l14-9v18z" fill={p.fin} />
          <circle cx="24" cy="20" r="2" fill="#0A1F2B" />
        </>
      );
    case 'long': // koi / clown loach
      return (
        <>
          {glow}
          <path d="M6 24q12-9 36-6c8 1 16 3 16 6s-8 5-16 6c-24 3-36-6-36-6z" fill={fill} />
          <path d="M6 24l-2 6 7-3zM6 24l-2-6 7 3z" fill={p.fin} />
          <circle cx="48" cy="22" r="1.8" fill="#0A1F2B" />
        </>
      );
    case 'crab':
      return (
        <>
          {glow}
          <ellipse cx="32" cy="28" rx="15" ry="9" fill={fill} />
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
          {glow}
          <path d="M4 24q10-10 18 0t18 0 16-1" stroke={p.body} strokeWidth="8" fill="none" strokeLinecap="round" />
          <circle cx="55" cy="22" r="1.6" fill="#0A1F2B" />
        </>
      );
    case 'swordfish':
      return (
        <>
          {glow}
          <path d="M14 24q12-8 30-5c6 1 10 3 10 5s-4 4-10 5c-18 3-30-5-30-5z" fill={fill} />
          <path d="M54 24l10-1-10 3z" fill={p.accent} />
          <path d="M14 24l-6-2 2 4z" fill={p.fin} />
          <path d="M30 19l3-7 1 8z" fill={p.fin} />
          <circle cx="48" cy="22" r="1.6" fill="#0A1F2B" />
        </>
      );
    case 'sunfish':
      return (
        <>
          {glow}
          <path d="M30 8c10 0 16 7 16 16s-6 16-16 16c-2 0-4 0-6-1 2-5 2-25 0-30 2-1 4-1 6-1z" fill={fill} />
          <path d="M24 9q-10 2-12 15 6 2 12-1zM24 39q-10-2-12-15 6-2 12 1z" fill={p.fin} opacity="0.85" />
          <circle cx="38" cy="20" r="2" fill="#0A1F2B" />
        </>
      );
    case 'anglerfish':
      return (
        <>
          {glow}
          <ellipse cx="30" cy="26" rx="15" ry="13" fill={fill} />
          <path d="M22 8q-1 8 4 12" stroke={p.accent} strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="22" cy="7" r="3.5" fill={p.fin} />
          <path d="M18 30l4-2 3 2 4-2 3 2" stroke="#0A1F2B" strokeWidth="1.4" fill="none" />
          <circle cx="33" cy="22" r="2" fill="#0A1F2B" />
          <path d="M44 26l8-5v10z" fill={p.fin} />
        </>
      );
    case 'lanternfish':
      return (
        <>
          {glow}
          <ellipse cx="34" cy="24" rx="14" ry="8" fill={fill} />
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
          {glow}
          <path d="M30 6q9 0 9 12v8H21v-8q0-12 9-12z" fill={fill} />
          <path d="M24 26q-2 14-5 16M28 27q-1 15-2 17M32 27q1 15 2 17M36 26q2 14 5 16" stroke={p.body} strokeWidth="2.6" fill="none" strokeLinecap="round" />
          <circle cx="26" cy="18" r="1.8" fill="#0A1F2B" />
          <circle cx="34" cy="18" r="1.8" fill="#0A1F2B" />
        </>
      );
    case 'crownjelly':
      return (
        <>
          {glow}
          <path d="M14 22a16 12 0 0132 0q-4 4-8 1-4 4-8 0-4 4-8 0-4 3-8-1z" fill={fill} opacity="0.92" />
          <path d="M18 24q4 18 2 22M26 25q1 19-1 23M34 25q-1 19 1 23M42 24q-4 18-2 22" stroke={p.fin} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.65" />
        </>
      );
    case 'urchin':
      return (
        <>
          {glow}
          <circle cx="32" cy="26" r="9" fill={fill} />
          <path d="M32 26L32 8M32 26l13-9M32 26l16 4M32 26l13 13M32 26l-13-9M32 26l-16 4M32 26l-13 13M32 26L32 44" stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'crayfish':
      return (
        <>
          {glow}
          <path d="M20 24h22q5 0 5 4t-5 4H20q-4 0-4-4t4-4z" fill={fill} />
          <path d="M47 28l8 3-8 3 4-3z" fill={p.fin} />
          <path d="M20 24q-8-3-12-9M20 32q-8 3-12 9" stroke={p.body} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M7 14l-4-3 6 1zM7 42l-4 3 6-1z" fill={p.accent} />
          <circle cx="40" cy="24" r="1.4" fill="#0A1F2B" />
        </>
      );
    case 'seal':
      return (
        <>
          {glow}
          <path d="M10 28q4-12 22-12 16 0 22 6 4 3 0 6-6 4-22 4-18 0-22-4z" fill={fill} />
          <path d="M52 24q6-2 9 1-3 4-9 3z" fill={p.fin} />
          <path d="M14 32q-3 6-1 9 4-1 6-6z" fill={p.fin} />
          <circle cx="48" cy="22" r="2" fill="#0A1F2B" />
          <path d="M52 26h7M52 28h6" stroke={p.accent} strokeWidth="1" strokeLinecap="round" opacity="0.6" />
        </>
      );
    case 'penguin':
      return (
        <>
          {glow}
          <ellipse cx="30" cy="26" rx="13" ry="16" fill={fill} />
          <ellipse cx="30" cy="28" rx="8" ry="12" fill={p.fin} />
          <path d="M30 22l5 3-5 3z" fill={p.accent} />
          <circle cx="27" cy="18" r="1.6" fill="#0A1F2B" />
          <circle cx="33" cy="18" r="1.6" fill="#0A1F2B" />
          <path d="M24 42l4 2M36 42l-4 2" stroke={p.accent} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'snail':
      return (
        <>
          {glow}
          <path d="M14 34q0-4 6-4h18q4 0 4 4z" fill={p.fin} />
          <circle cx="34" cy="22" r="13" fill={fill} />
          <path d="M34 22a8 8 0 10-3 6 5 5 0 102-9" stroke={p.accent} strokeWidth="2" fill="none" />
          <path d="M14 30q-4-2-4-6M16 30q-3-3-2-7" stroke={p.body} strokeWidth="2" strokeLinecap="round" />
        </>
      );
    case 'small':
    default:
      return (
        <>
          {glow}
          <ellipse cx="28" cy="24" rx="14" ry="10" fill={fill} />
          <path d="M40 24l12-7v14z" fill={p.fin} />
          <path
            d="M28 14q4-4 8-3M28 34q4 4 8 3"
            stroke={p.fin}
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
            opacity="0.6"
          />
          <circle cx="22" cy="21" r="1.8" fill="#0A1F2B" />
        </>
      );
  }
}
