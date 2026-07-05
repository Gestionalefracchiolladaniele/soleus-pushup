'use client';

import { tierPaletteFor, type Tier } from '../../design/tokens';
import type { Inhabitant, WorldViewProps } from '../types';
import './hive.css';

const EYE = '#0A1F2B';

/**
 * SVG body for one hive inhabitant. CONVENTION: every bee is drawn FACING RIGHT
 * (head on the +x side). The traveller flips it with scaleX(-1) when flying
 * right→left so it always faces its direction of travel. Comb ELEMENTS (honey
 * cell, brood, pollen…) are rooted — they don't travel, they shimmer/pulse.
 *
 * Animated sub-parts: bee wings (`hv-wing`) vibrate fast.
 */
export function hiveShape(species: string, p: { body: string; fin: string; accent: string }) {
  switch (species) {
    case 'queen': // long elegant body, crown, folded wings
      return (
        <>
          <ellipse className="hv-wing" cx="19" cy="17" rx="11" ry="5.5" fill="#FFFFFF" opacity="0.5" transform="rotate(-20 19 17)" style={{ transformOrigin: '28px 20px' }} />
          <ellipse className="hv-wing" cx="37" cy="17" rx="11" ry="5.5" fill="#FFFFFF" opacity="0.5" transform="rotate(20 37 17)" style={{ transformOrigin: '28px 20px' }} />
          <ellipse cx="30" cy="26" rx="20" ry="9" fill={p.body} />
          <path d="M22 19v14M30 18v16M38 19v14M46 20v12" stroke={p.accent} strokeWidth="2.4" />
          <circle cx="51" cy="24" r="5" fill={p.body} />
          <path d="M47 13l2 5 3-4 1 5 3-4 1 6h-12z" fill={p.fin} />
          <path d="M53 21l3-5M51 19l1-5" stroke={p.accent} strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="51" cy="24" r="1.4" fill={EYE} />
        </>
      );
    case 'drone': // stout body, big eyes
      return (
        <>
          <ellipse className="hv-wing" cx="22" cy="17" rx="12" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(-20 22 17)" style={{ transformOrigin: '30px 20px' }} />
          <ellipse className="hv-wing" cx="40" cy="17" rx="12" ry="6" fill="#FFFFFF" opacity="0.45" transform="rotate(20 40 17)" style={{ transformOrigin: '30px 20px' }} />
          <ellipse cx="30" cy="26" rx="15" ry="11" fill={p.body} />
          <path d="M24 17v18M31 16v20M38 17v18" stroke={p.accent} strokeWidth="3" />
          <ellipse cx="46" cy="24" rx="6" ry="5.5" fill={p.body} />
          <circle cx="44" cy="22" r="2" fill={EYE} />
          <circle cx="49" cy="22" r="2" fill={EYE} />
        </>
      );
    case 'forager': // worker with a pollen basket on the leg
      return (
        <>
          <ellipse className="hv-wing" cx="22" cy="18" rx="10" ry="5.5" fill="#FFFFFF" opacity="0.5" transform="rotate(-22 22 18)" style={{ transformOrigin: '30px 20px' }} />
          <ellipse className="hv-wing" cx="40" cy="18" rx="10" ry="5.5" fill="#FFFFFF" opacity="0.5" transform="rotate(22 40 18)" style={{ transformOrigin: '30px 20px' }} />
          <ellipse cx="30" cy="26" rx="13" ry="9" fill={p.body} />
          <path d="M24 19v14M30 18v16M36 19v14" stroke={p.accent} strokeWidth="2.6" />
          <circle cx="44" cy="24" r="5" fill={p.body} />
          <path d="M46 20l3-5M44 19l1-6" stroke={p.accent} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="45" cy="23" r="1.4" fill={EYE} />
          {/* pollen basket */}
          <circle cx="19" cy="33" r="3.5" fill={p.fin} />
        </>
      );
    case 'worker':
    default: {
      if (
        species === 'honeycell' || species === 'broodcell' || species === 'cappedcell' ||
        species === 'queencell' || species === 'pollen' || species === 'larva' || species === 'egg' ||
        species === 'pupa' || species === 'wax' || species === 'nectar' || species === 'propolis' ||
        species === 'royaljelly' || species === 'comb' || species === 'honeypot' || species === 'mudcell' ||
        species === 'tube'
      ) {
        return rootedShape(species, p);
      }
      // worker bee
      return (
        <>
          <ellipse className="hv-wing" cx="22" cy="18" rx="10" ry="5.5" fill="#FFFFFF" opacity="0.5" transform="rotate(-22 22 18)" style={{ transformOrigin: '30px 20px' }} />
          <ellipse className="hv-wing" cx="40" cy="18" rx="10" ry="5.5" fill="#FFFFFF" opacity="0.5" transform="rotate(22 40 18)" style={{ transformOrigin: '30px 20px' }} />
          <ellipse cx="30" cy="26" rx="13" ry="9" fill={p.body} />
          <path d="M24 19v14M30 18v16M36 19v14" stroke={p.accent} strokeWidth="2.6" />
          <circle cx="44" cy="24" r="5" fill={p.body} />
          <path d="M46 20l3-5M44 19l1-6" stroke={p.accent} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="45" cy="23" r="1.4" fill={EYE} />
        </>
      );
    }
  }
}

/** Rooted comb elements — drawn centred, no travel. */
function rootedShape(species: string, p: { body: string; fin: string; accent: string }) {
  switch (species) {
    case 'honeycell':
    case 'cappedcell':
      return (
        <>
          <path d="M32 6l16 9v18l-16 9-16-9V15z" fill={p.accent} opacity="0.5" />
          <path d="M32 12l11 6v12l-11 6-11-6V18z" fill={p.body} />
          {species === 'cappedcell' ? (
            <ellipse cx="32" cy="24" rx="11" ry="11" fill={p.fin} opacity="0.85" />
          ) : (
            <>
              <ellipse cx="32" cy="20" rx="8" ry="4.5" fill={p.fin} />
              <path d="M32 32q2 6 2 8 0-2 2-8" fill={p.fin} opacity="0.8" />
            </>
          )}
        </>
      );
    case 'broodcell':
      return (
        <>
          <path d="M32 6l15 8v17l-15 8-15-8V14z" fill={p.accent} opacity="0.45" />
          <path d="M14 28q2-7 9-7t9 4 9 4 9-2q1 7-7 10-6 2-11-1-5 3-11 1-7-3-7-9z" fill={p.body} />
          <circle cx="22" cy="25" r="2" fill={p.fin} />
          <circle cx="32" cy="23" r="2" fill={p.fin} />
          <circle cx="42" cy="24" r="2" fill={p.fin} />
          <circle cx="19" cy="27" r="1.1" fill={EYE} />
        </>
      );
    case 'queencell': // peanut-shaped royal cell hanging down
      return (
        <>
          <path d="M32 8q9 0 9 12t-3 18q-6 4-12 0-3-6-3-18t9-12z" fill={p.body} />
          <path d="M28 18q4 3 8 0M28 26q4 3 8 0M28 34q4 3 8 0" stroke={p.accent} strokeWidth="1.4" fill="none" opacity="0.5" />
        </>
      );
    case 'pollen':
      return (
        <>
          <circle cx="24" cy="28" r="9" fill={p.body} />
          <circle cx="38" cy="22" r="8" fill={p.body} />
          <circle cx="40" cy="34" r="6.5" fill={p.fin} />
          <circle cx="20" cy="22" r="2" fill={p.fin} opacity="0.8" />
          <circle cx="30" cy="34" r="2" fill={p.fin} opacity="0.8" />
        </>
      );
    case 'larva':
      return (
        <>
          <path d="M14 28q2-8 9-8t9 4 9 4 9-2q1 8-7 11-6 2-11-1-5 3-11 1-7-3-7-9z" fill={p.body} />
          <circle cx="20" cy="24" r="2.5" fill={p.fin} />
          <circle cx="30" cy="22" r="2.5" fill={p.fin} />
          <circle cx="40" cy="22" r="2.5" fill={p.fin} />
          <circle cx="17" cy="26" r="1.2" fill={EYE} />
        </>
      );
    case 'egg':
      return (
        <>
          <ellipse cx="26" cy="28" rx="4" ry="9" fill={p.body} transform="rotate(-12 26 28)" />
          <ellipse cx="34" cy="26" rx="4" ry="9" fill={p.body} transform="rotate(8 34 26)" />
          <ellipse cx="42" cy="28" rx="4" ry="8" fill={p.fin} transform="rotate(16 42 28)" />
        </>
      );
    case 'pupa':
      return (
        <>
          <ellipse cx="32" cy="26" rx="12" ry="15" fill={p.body} />
          <path d="M23 20q9 4 18 0M22 28q10 4 20 0M23 36q9 3 18 0" stroke={p.accent} strokeWidth="1.4" fill="none" opacity="0.5" />
        </>
      );
    case 'wax':
      return (
        <>
          <path d="M32 12l14 8v16l-14 8-14-8V20z" fill={p.body} opacity="0.7" />
          <path d="M32 12l14 8v16l-14 8-14-8V20z" fill="none" stroke={p.fin} strokeWidth="1.5" />
        </>
      );
    case 'nectar':
      return (
        <>
          <path d="M32 10q9 12 9 20a9 9 0 01-18 0c0-8 9-20 9-20z" fill={p.body} opacity="0.9" />
          <ellipse cx="28" cy="26" rx="3" ry="5" fill="#FFFFFF" opacity="0.45" />
        </>
      );
    case 'propolis':
      return (
        <>
          <ellipse cx="30" cy="28" rx="12" ry="10" fill={p.body} />
          <ellipse cx="40" cy="22" rx="7" ry="6" fill={p.fin} />
          <ellipse cx="26" cy="24" rx="3" ry="3" fill="#FFFFFF" opacity="0.3" />
        </>
      );
    case 'royaljelly':
      return (
        <>
          <path d="M16 30q0-10 16-10t16 10q0 6-16 6t-16-6z" fill={p.body} />
          <ellipse cx="24" cy="26" rx="3" ry="2.5" fill="#FFFFFF" opacity="0.5" />
          <path d="M20 32q12 4 24 0" stroke={p.fin} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
        </>
      );
    case 'comb': // small comb panel
      return (
        <>
          {([
            [22, 18], [34, 18], [28, 28], [40, 28], [22, 36], [34, 36],
          ] as const).map(([cx, cy], i) => (
            <path key={i} d={`M${cx} ${cy - 7}l6 4v8l-6 4-6-4v-8z`} fill={i % 2 ? p.fin : p.body} stroke={p.accent} strokeWidth="1" />
          ))}
        </>
      );
    case 'honeypot': // round storage pot
      return (
        <>
          <ellipse cx="32" cy="28" rx="14" ry="13" fill={p.body} />
          <ellipse cx="32" cy="18" rx="9" ry="4" fill={p.accent} opacity="0.6" />
          <ellipse cx="32" cy="18" rx="6" ry="2.5" fill={p.fin} />
          <path d="M22 30q10 6 20 0" stroke={p.fin} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.6" />
        </>
      );
    case 'mudcell':
      return (
        <>
          <rect x="18" y="14" width="28" height="24" rx="4" fill={p.body} />
          <ellipse cx="32" cy="26" rx="7" ry="9" fill={p.accent} opacity="0.5" />
          <path d="M20 18q12 4 24 0M20 34q12 4 24 0" stroke={p.fin} strokeWidth="1.4" fill="none" opacity="0.5" />
        </>
      );
    case 'tube': // reed / nest tube
      return (
        <>
          <rect x="14" y="18" width="36" height="14" rx="7" fill={p.body} />
          <ellipse cx="18" cy="25" rx="3" ry="6" fill={p.accent} />
          <path d="M26 25h20" stroke={p.fin} strokeWidth="1.4" opacity="0.5" />
        </>
      );
    default:
      return <ellipse cx="32" cy="26" rx="12" ry="10" fill={p.body} />;
  }
}

const TRAVELLERS = new Set(['worker', 'drone', 'queen', 'forager']);

const ROOTED_MOTION: Record<string, string> = {
  honeycell: 'hv-glow', cappedcell: 'hv-glow', broodcell: 'hv-glow', queencell: 'hv-glow',
  comb: 'hv-glow', honeypot: 'hv-glow', royaljelly: 'hv-glow', nectar: 'hv-glow',
  pollen: 'hv-glow', propolis: 'hv-glow', wax: 'hv-glow', mudcell: 'hv-glow', tube: 'hv-glow',
  egg: 'hv-pulse', larva: 'hv-crawl', pupa: 'hv-pulse',
};

function Inhabitant_({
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
  const p = tierPaletteFor(themeId, (inhabitant.tier as Tier) ?? 'teal');
  const sp = inhabitant.species;
  const travels = TRAVELLERS.has(sp);
  const name = inhabitant.nickname || inhabitant.label;
  const w = 48 * s;

  if (travels) {
    // bees fly across; drawn facing RIGHT → flip when going LEFT
    const goLeft = index % 2 === 1;
    const top = 22 + ((index * 21) % 50);
    const dur = 10 + ((index * 4) % 12);
    const delay = (index * 2.3) % 9;
    return (
      <div
        className={`hv-trav ${goLeft ? 'hv-go-l' : 'hv-go-r'}`}
        style={{ top: `${top}%`, width: w, animationDuration: `${dur}s`, animationDelay: `${-delay}s` }}
      >
        {inhabitant.showName && name && <span className="hv-nametag" style={{ fontSize: 9 * s }}>{name}</span>}
        <div style={goLeft ? { transform: 'scaleX(-1)' } : undefined}>
          <svg className="hv-fly" width={w} height={w * 0.75} viewBox="0 0 64 48" aria-hidden="true">
            {hiveShape(sp, p)}
          </svg>
        </div>
      </div>
    );
  }

  // rooted comb element
  const left = 8 + ((index * 29) % 84);
  const top = 20 + ((index * 19) % 56);
  const motion = ROOTED_MOTION[sp] ?? 'hv-glow';
  const delay = (index * 0.5) % 4;
  return (
    <div className="hv-rooted" style={{ left: `${left}%`, top: `${top}%`, width: w }}>
      {inhabitant.showName && name && <span className="hv-nametag" style={{ fontSize: 9 * s }}>{name}</span>}
      <svg className={motion} width={w} height={w * 0.75} viewBox="0 0 64 48" aria-hidden="true" style={{ animationDelay: `${delay}s` }}>
        {hiveShape(sp, p)}
      </svg>
    </div>
  );
}

/** One honeycomb cell that fills with honey from the TOP rows down as light rises. */
function HoneyComb({ light, s }: { light: number; s: number }) {
  const cols = 7;
  const rows = 4;
  const cells: { x: number; y: number; row: number }[] = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      cells.push({ x: c * 14.5 + (r % 2 ? 7.25 : 0) + 4, y: r * 10 + 6, row: r });
    }
  }
  return (
    <svg className="hv-comb" viewBox="0 0 110 48" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {cells.map(({ x, y, row }, i) => {
        // top rows (row 0) fill first
        const rowThreshold = row / (rows + 1);
        const local = Math.max(0, Math.min(1, (light - rowThreshold) * (rows + 1)));
        return (
          <g key={i}>
            <path d={`M${x + 5} ${y}l5 3v5l-5 3-5-3v-5z`} fill="#3A2A0E" stroke="#5C3D12" strokeWidth="0.6" />
            <path d={`M${x + 5} ${y}l5 3v5l-5 3-5-3v-5z`} fill="#FBBF24" opacity={local * 0.95} />
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Hive view — the inside of a colony. Timer mechanic is its OWN (NOT the
 * aquarium's cleaning band, CLAUDE.md gotcha #25): the honeycomb fills with golden
 * honey from the TOP rows DOWN as `progress` rises (the honey drips down by
 * gravity). At rest the fill reflects `clarity`. Bees fly across; comb elements
 * shimmer in place. Honey/amber colours live ONLY here (brand stays orange).
 */
export function HiveView({
  clarity,
  inhabitants,
  progress,
  theme,
  sessionActive = false,
  size = 'dashboard',
  reducedMotion = false,
  rich = false,
}: WorldViewProps) {
  const light = sessionActive ? progress : clarity;
  const s = size === 'popup' ? 0.78 : size === 'hero' ? 1.2 : 1;

  const themeVars = theme
    ? ({
        '--hv-wall-top': theme.palette.bgTop,
        '--hv-wall-mid': theme.palette.bgMid,
        '--hv-wall-bottom': theme.palette.bgBottom,
        '--hv-tint': theme.palette.tint,
        '--hv-ray': theme.palette.ray,
        '--hv-mote': theme.palette.bubble,
        '--hv-cell-from': theme.palette.decorA[0],
        '--hv-cell-to': theme.palette.decorA[1],
        '--hv-honey-from': theme.palette.decorB[0],
        '--hv-honey-to': theme.palette.decorB[1],
        '--hv-floor': theme.palette.floor,
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      className={`hv-hive hv-hive--${size}`}
      data-theme={theme?.id}
      style={themeVars}
      role="img"
      aria-label={`Hive${theme ? ` (${theme.label})` : ''}, ${Math.round(light * 100)}% full of honey, ${inhabitants.length} inhabitants`}
    >
      <div className="hv-wall" />

      {/* honeycomb that fills with honey top→down = the timer */}
      <HoneyComb light={light} s={s} />

      {/* biome signature decor */}
      <BiomeDecor themeId={theme?.id} s={s} size={size} rich={rich} />

      {/* inhabitants */}
      {inhabitants.slice(0, size === 'popup' ? 6 : 12).map((inh, i) => (
        <Inhabitant_ key={inh.id} inhabitant={inh} index={i} s={s} themeId={theme?.id} />
      ))}

      {/* drifting pollen motes */}
      {!reducedMotion && (
        <>
          <span className="hv-mote" style={{ left: '22%', top: '40%', animationDuration: '7s' }} />
          <span className="hv-mote" style={{ left: '64%', top: '30%', animationDuration: '8.5s', animationDelay: '2.5s' }} />
          {rich && <span className="hv-mote" style={{ left: '44%', top: '55%', animationDuration: '6.5s', animationDelay: '3.4s' }} />}
        </>
      )}
    </div>
  );
}

/**
 * Per-biome signature decor: honeybee = wax comb ridges; bumblebee = mossy clumps;
 * mason = mud tubes; stingless = resin pots; vault = golden glow + crown motif.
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
  switch (themeId) {
    case 'hive-bumblebee':
      return (
        <>
          <span className="hv-decor hv-moss hv-moss--1" aria-hidden="true" />
          {!popup && <span className="hv-decor hv-moss hv-moss--2" aria-hidden="true" />}
        </>
      );
    case 'hive-mason':
      return (
        <>
          <span className="hv-decor hv-mudtube hv-mudtube--1" aria-hidden="true" />
          <span className="hv-decor hv-mudtube hv-mudtube--2" aria-hidden="true" />
          {!popup && <span className="hv-decor hv-mudtube hv-mudtube--3" aria-hidden="true" />}
        </>
      );
    case 'hive-stingless':
      return (
        <>
          <span className="hv-decor hv-pot hv-pot--1" aria-hidden="true" />
          {!popup && <span className="hv-decor hv-pot hv-pot--2" aria-hidden="true" />}
        </>
      );
    case 'hive-vault':
      return (
        <>
          <span className="hv-decor hv-royalglow" aria-hidden="true" />
          {rich && <span className="hv-decor hv-royalglow hv-royalglow--2" aria-hidden="true" />}
        </>
      );
    case 'hive-honeybee':
    default:
      return <span className="hv-decor hv-ridge" aria-hidden="true" />;
  }
}
