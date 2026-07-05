'use client';

import { tierPaletteFor, type Tier } from '../../design/tokens';
import type { Inhabitant, WorldViewProps } from '../types';
import './anthill.css';

const EYE = '#0A1F2B';

/**
 * SVG body for one anthill inhabitant. CONVENTION: every ant/creature is drawn
 * FACING LEFT (head on the -x side). The traveller flips it with scaleX(-1) when
 * walking left→right, so it always faces its direction of travel. Rooted nest
 * elements (eggs, larvae, fungus, seeds) don't travel.
 *
 * Animated sub-parts: ant legs (`an-leg-l`/`an-leg-r`, opposite phase = a stride),
 * antennae (`an-antenna`); wings on winged castes (`an-wing`).
 */
export function antShape(species: string, p: { body: string; fin: string; accent: string }) {
  switch (species) {
    case 'queen': // unique: crown + big segmented gaster + folded wings
      return (
        <>
          <path className="an-wing" d="M30 18q14-9 26-6-9 8-24 9z" fill={p.fin} opacity="0.35" style={{ transformOrigin: '32px 18px' }} />
          <path className="an-wing" d="M30 20q12-5 22-2-8 6-20 7z" fill={p.fin} opacity="0.28" style={{ transformOrigin: '32px 20px' }} />
          <path className="an-leg-l" d="M26 24q-7-7-13-10M26 26q-8-2-15 0M26 28q-7 7-13 11" stroke={p.accent} strokeWidth="1.7" fill="none" strokeLinecap="round" style={{ transformOrigin: '26px 26px' }} />
          <path className="an-leg-r" d="M27 28q-3 8-9 11M30 29q1 9-2 13M34 29q4 8 3 13" stroke={p.accent} strokeWidth="1.7" fill="none" strokeLinecap="round" opacity="0.85" style={{ transformOrigin: '30px 28px' }} />
          <ellipse cx="46" cy="27" rx="16" ry="10" fill={p.body} />
          <path d="M40 21q0 12 0 12M46 19q0 16 0 16M52 21q0 12 0 12" stroke={p.accent} strokeWidth="1.2" opacity="0.35" />
          <ellipse cx="31" cy="26" rx="3" ry="3.5" fill={p.accent} />
          <ellipse cx="25" cy="25" rx="6" ry="6" fill={p.body} />
          <circle cx="14" cy="24" r="6.5" fill={p.body} />
          <path d="M9 18l1.5-6 2.5 5 2.5-5 1.5 6z" fill={p.fin} />
          <path className="an-antenna" d="M9 21l-5-6M12 19l-3-7" stroke={p.accent} strokeWidth="1.5" fill="none" strokeLinecap="round" style={{ transformOrigin: '12px 21px' }} />
          <circle cx="12" cy="23" r="1.7" fill={EYE} />
        </>
      );
    case 'soldier': // big mandibles
      return (
        <>
          <path className="an-leg-l" d="M30 22q-7-7-13-9M30 26q-7 7-13 9" stroke={p.accent} strokeWidth="1.8" fill="none" strokeLinecap="round" style={{ transformOrigin: '30px 24px' }} />
          <path className="an-leg-r" d="M44 22q7-7 13-8M44 28q7 7 13 8" stroke={p.accent} strokeWidth="1.8" fill="none" strokeLinecap="round" style={{ transformOrigin: '44px 25px' }} />
          <ellipse cx="44" cy="25" rx="11" ry="7" fill={p.body} />
          <circle cx="29" cy="24" r="5" fill={p.body} />
          <ellipse cx="16" cy="24" rx="8" ry="7" fill={p.body} />
          <path d="M9 20l-7-4 7-1zM9 28l-7 4 7 1z" fill={p.accent} />
          <circle cx="13" cy="22" r="1.6" fill={EYE} />
        </>
      );
    case 'forager': // worker carrying a tiny crumb
      return (
        <>
          <path className="an-leg-l" d="M30 22q-6-8-12-10M30 26q-6 8-12 10" stroke={p.accent} strokeWidth="1.7" fill="none" strokeLinecap="round" style={{ transformOrigin: '30px 24px' }} />
          <path className="an-leg-r" d="M44 22q6-8 12-9M44 26q6 8 12 9" stroke={p.accent} strokeWidth="1.7" fill="none" strokeLinecap="round" style={{ transformOrigin: '44px 24px' }} />
          <ellipse cx="44" cy="24" rx="9" ry="6" fill={p.body} />
          <circle cx="30" cy="24" r="5" fill={p.body} />
          <circle cx="18" cy="24" r="6" fill={p.body} />
          <circle cx="9" cy="20" r="3.5" fill={p.fin} />
          <path className="an-antenna" d="M14 20l-5-7M18 18l-2-9" stroke={p.accent} strokeWidth="1.6" fill="none" strokeLinecap="round" style={{ transformOrigin: '16px 20px' }} />
          <circle cx="15" cy="22" r="1.5" fill={EYE} />
        </>
      );
    case 'winged': // alate — body + big wings
      return (
        <>
          <path className="an-wing" d="M28 20q16-12 30-8-10 12-30 12z" fill={p.fin} opacity="0.4" style={{ transformOrigin: '30px 20px' }} />
          <path className="an-wing" d="M28 22q14-6 26-2-9 9-26 8z" fill={p.fin} opacity="0.3" style={{ transformOrigin: '30px 22px' }} />
          <path className="an-leg-l" d="M28 24q-6-7-12-9M28 27q-6 7-12 9" stroke={p.accent} strokeWidth="1.6" fill="none" strokeLinecap="round" style={{ transformOrigin: '28px 25px' }} />
          <ellipse cx="44" cy="26" rx="11" ry="7" fill={p.body} />
          <circle cx="28" cy="25" r="5" fill={p.body} />
          <circle cx="16" cy="24" r="5.5" fill={p.body} />
          <path className="an-antenna" d="M11 20l-4-6M15 19l-2-7" stroke={p.accent} strokeWidth="1.5" fill="none" strokeLinecap="round" style={{ transformOrigin: '14px 20px' }} />
          <circle cx="13" cy="23" r="1.5" fill={EYE} />
        </>
      );
    case 'aphid':
      return (
        <>
          <ellipse cx="32" cy="27" rx="13" ry="11" fill={p.body} />
          <circle cx="44" cy="22" r="4.5" fill={p.fin} />
          <path d="M44 31q3 4 7 4M44 33q4 2 8 1" stroke={p.accent} strokeWidth="1.4" fill="none" strokeLinecap="round" opacity="0.7" />
          <path d="M20 22l-6-4M20 27l-7 0M20 32l-6 4" stroke={p.body} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M46 19l2-5M44 18l-1-5" stroke={p.accent} strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="45" cy="21" r="1.3" fill={EYE} />
        </>
      );
    case 'beetle':
      return (
        <>
          <ellipse cx="32" cy="26" rx="15" ry="12" fill={p.body} />
          <path d="M32 14v24" stroke={p.accent} strokeWidth="1.6" />
          <ellipse cx="32" cy="15" rx="6" ry="4" fill={p.fin} />
          <path d="M30 12l-3-6M34 12l3-6" stroke={p.accent} strokeWidth="1.6" strokeLinecap="round" />
          <path className="an-leg-l" d="M17 22l-7-3M17 28l-7 3" stroke={p.body} strokeWidth="2" strokeLinecap="round" style={{ transformOrigin: '17px 25px' }} />
          <path className="an-leg-r" d="M47 22l7-3M47 28l7 3" stroke={p.body} strokeWidth="2" strokeLinecap="round" style={{ transformOrigin: '47px 25px' }} />
          <circle cx="29" cy="15" r="1.1" fill={EYE} />
          <circle cx="35" cy="15" r="1.1" fill={EYE} />
        </>
      );
    case 'millipede':
      return (
        <>
          <path d="M8 28q6-10 14-8t14 4 14-2 6-2" stroke={p.body} strokeWidth="7" fill="none" strokeLinecap="round" />
          <path d="M8 28q6-10 14-8t14 4 14-2 6-2" stroke={p.accent} strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.5" />
          <circle cx="9" cy="22" r="1.3" fill={EYE} />
        </>
      );
    case 'mite':
      return (
        <>
          <ellipse cx="32" cy="26" rx="10" ry="9" fill={p.body} />
          <path d="M22 22l-6-3M22 26l-7 0M22 30l-6 3M42 22l6-3M42 26l7 0M42 30l6 3" stroke={p.accent} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="28" cy="24" r="1.2" fill={EYE} />
        </>
      );
    // ── rooted nest elements (no travel) ──
    case 'egg':
      return (
        <>
          <ellipse cx="22" cy="28" rx="7" ry="9" fill={p.body} />
          <ellipse cx="36" cy="24" rx="6.5" ry="8.5" fill={p.body} />
          <ellipse cx="46" cy="30" rx="6" ry="7.5" fill={p.fin} />
          <ellipse cx="19" cy="24" rx="2.5" ry="3" fill="#FFFFFF" opacity="0.4" />
        </>
      );
    case 'larva':
      return (
        <>
          <path d="M12 26q3-9 11-8 4 .5 6 4t8 2 9 2q2 8-6 11-7 2-12-2-5 3-11 0-7-3-5-11z" fill={p.body} />
          <path d="M20 22v8M28 21v9M36 22v8M44 24v6" stroke={p.accent} strokeWidth="1.2" opacity="0.5" />
          <circle cx="16" cy="25" r="1.3" fill={EYE} />
        </>
      );
    case 'pupa': // cocoon
      return (
        <>
          <ellipse cx="32" cy="26" rx="13" ry="16" fill={p.body} />
          <path d="M22 20q10 4 20 0M21 28q11 4 22 0M22 36q10 3 20 0" stroke={p.accent} strokeWidth="1.4" fill="none" opacity="0.5" />
          <ellipse cx="32" cy="14" rx="8" ry="5" fill={p.fin} opacity="0.7" />
        </>
      );
    case 'seed':
      return (
        <>
          <ellipse cx="26" cy="28" rx="9" ry="7" fill={p.body} transform="rotate(-18 26 28)" />
          <ellipse cx="40" cy="24" rx="8" ry="6" fill={p.fin} transform="rotate(12 40 24)" />
          <path d="M22 28q4-4 8-2M36 24q4-3 8-1" stroke={p.accent} strokeWidth="1.2" fill="none" opacity="0.6" />
        </>
      );
    case 'droplet':
      return (
        <>
          <path d="M32 10q9 12 9 20a9 9 0 01-18 0c0-8 9-20 9-20z" fill={p.body} opacity="0.85" />
          <ellipse cx="28" cy="26" rx="3" ry="5" fill="#FFFFFF" opacity="0.4" />
        </>
      );
    case 'fungus': // cultivated fungus garden / mushroom
      return (
        <>
          <path d="M14 34q0-10 18-10t18 10z" fill={p.body} />
          <path d="M14 34q0-10 18-10t18 10z" fill={p.fin} opacity="0.4" />
          <path d="M28 34v10M36 34v10" stroke={p.accent} strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="28" r="2" fill={p.fin} />
          <circle cx="40" cy="29" r="2" fill={p.fin} />
          <circle cx="32" cy="26" r="2.2" fill={p.fin} />
        </>
      );
    case 'leaf': // carried leaf fragment / leaf roll
      return (
        <>
          <path d="M14 34q4-22 36-22-4 22-36 22z" fill={p.body} />
          <path d="M20 30q12-12 24-14" stroke={p.accent} strokeWidth="1.6" fill="none" opacity="0.6" />
          <path d="M24 32l-3 6M30 30l-2 6M36 27l-2 6" stroke={p.accent} strokeWidth="1.2" opacity="0.5" />
        </>
      );
    case 'leafcarry': // worker carrying a leaf overhead
      return (
        <>
          <path d="M10 14q6-8 22-6t22 8q-22 6-44-2z" fill={p.fin} />
          <path d="M12 14q18 4 40 0" stroke={p.accent} strokeWidth="1.2" fill="none" opacity="0.5" />
          <path className="an-leg-l" d="M28 30q-6-6-12-8M28 34q-6 6-12 8" stroke={p.accent} strokeWidth="1.6" fill="none" strokeLinecap="round" style={{ transformOrigin: '28px 32px' }} />
          <path className="an-leg-r" d="M40 30q6-6 12-8M40 34q6 6 12 8" stroke={p.accent} strokeWidth="1.6" fill="none" strokeLinecap="round" style={{ transformOrigin: '40px 32px' }} />
          <ellipse cx="40" cy="32" rx="8" ry="5" fill={p.body} />
          <circle cx="28" cy="31" r="4.5" fill={p.body} />
          <circle cx="18" cy="30" r="5" fill={p.body} />
          <circle cx="15" cy="29" r="1.3" fill={EYE} />
        </>
      );
    case 'sawdust':
      return (
        <>
          <path d="M12 38q4-8 20-8t20 8z" fill={p.body} />
          <circle cx="20" cy="32" r="2" fill={p.fin} />
          <circle cx="30" cy="30" r="2.2" fill={p.fin} />
          <circle cx="40" cy="32" r="2" fill={p.fin} />
          <circle cx="35" cy="34" r="1.6" fill={p.accent} />
        </>
      );
    case 'gallery': // carved wood gallery section
      return (
        <>
          <rect x="12" y="14" width="40" height="24" rx="3" fill={p.body} />
          <path d="M18 20q8 6 28 0M18 30q8 6 28 0" stroke={p.accent} strokeWidth="2" fill="none" opacity="0.5" />
          <ellipse cx="24" cy="26" rx="4" ry="6" fill={p.fin} />
          <ellipse cx="40" cy="26" rx="4" ry="6" fill={p.fin} />
        </>
      );
    case 'cluster': // bivouac / brood cluster / column
      return (
        <>
          {[
            [22, 24], [32, 22], [42, 24], [27, 30], [37, 30], [32, 34],
          ].map(([cx, cy], i) => (
            <ellipse key={i} cx={cx} cy={cy} rx="6" ry="4.5" fill={i % 2 ? p.fin : p.body} />
          ))}
        </>
      );
    case 'worker':
    default:
      return (
        <>
          <path className="an-leg-l" d="M30 22q-6-8-12-10M30 24q-7-2-13 0M30 26q-6 8-12 10" stroke={p.accent} strokeWidth="1.8" fill="none" strokeLinecap="round" style={{ transformOrigin: '30px 24px' }} />
          <path className="an-leg-r" d="M44 22q6-8 12-9M44 26q6 8 12 9M44 24q7-1 13 0" stroke={p.accent} strokeWidth="1.8" fill="none" strokeLinecap="round" style={{ transformOrigin: '44px 24px' }} />
          <ellipse cx="44" cy="24" rx="9" ry="6" fill={p.body} />
          <circle cx="30" cy="24" r="5" fill={p.body} />
          <circle cx="18" cy="24" r="6" fill={p.body} />
          <path className="an-antenna" d="M14 20l-5-7M18 18l-2-9" stroke={p.accent} strokeWidth="1.6" fill="none" strokeLinecap="round" style={{ transformOrigin: '16px 20px' }} />
          <circle cx="15" cy="22" r="1.5" fill={EYE} />
        </>
      );
  }
}

// which inhabitants travel (walk across) vs sit rooted in the nest
const TRAVELLERS = new Set([
  'worker', 'soldier', 'queen', 'forager', 'winged', 'aphid', 'beetle', 'millipede', 'mite', 'leafcarry',
]);
// personal in-place motion for rooted elements
const ROOTED_MOTION: Record<string, string> = {
  egg: 'an-pulse', larva: 'an-crawl', pupa: 'an-pulse', seed: 'an-pulse',
  droplet: 'an-glow', fungus: 'an-glow', leaf: 'an-sway', sawdust: 'an-pulse',
  gallery: 'an-glow', cluster: 'an-pulse',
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
  const w = 46 * s;

  if (travels) {
    // walks across a ground lane; faces its direction of travel (drawn facing LEFT)
    const goRight = index % 2 === 0;
    const top = 28 + ((index * 19) % 56);
    const dur = 9 + ((index * 4) % 11);
    const delay = (index * 2.1) % 9;
    return (
      <div
        className={`an-trav ${goRight ? 'an-go-r' : 'an-go-l'}`}
        style={{ top: `${top}%`, width: w, animationDuration: `${dur}s`, animationDelay: `${-delay}s` }}
      >
        {inhabitant.showName && name && <span className="an-nametag" style={{ fontSize: 9 * s }}>{name}</span>}
        {/* drawn facing LEFT → flip when going RIGHT so it faces forward */}
        <div style={goRight ? { transform: 'scaleX(-1)' } : undefined}>
          <svg className="an-walk" width={w} height={w * 0.75} viewBox="0 0 64 48" aria-hidden="true">
            {antShape(sp, p)}
          </svg>
        </div>
      </div>
    );
  }

  // rooted nest element — placed, vibrates in place
  const left = 8 + ((index * 27) % 84);
  const top = 40 + ((index * 17) % 46);
  const motion = ROOTED_MOTION[sp] ?? 'an-pulse';
  const delay = (index * 0.5) % 4;
  return (
    <div className="an-rooted" style={{ left: `${left}%`, top: `${top}%`, width: w }}>
      {inhabitant.showName && name && <span className="an-nametag" style={{ fontSize: 9 * s }}>{name}</span>}
      <svg className={motion} width={w} height={w * 0.75} viewBox="0 0 64 48" aria-hidden="true" style={{ animationDelay: `${delay}s` }}>
        {antShape(sp, p)}
      </svg>
    </div>
  );
}

/**
 * Anthill view — a cross-section of the nest. Timer mechanic is its OWN (NOT the
 * aquarium's top-down band, CLAUDE.md gotcha #25): the whole scene tints from
 * DARK/DULL → LIGHT/WARM as `progress` rises (a global brightness+saturation lift
 * + a dark veil that fades out), and the inhabitants emerge crisp from the shadow.
 * At rest the lift reflects `clarity`. Soil/amber colours live ONLY here.
 */
export function AnthillView({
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

  const stageFilter = `brightness(${(0.6 + light * 0.75).toFixed(2)}) saturate(${(0.5 + light * 0.9).toFixed(2)})`;
  const veilOpacity = 0.7 * (1 - light);

  const themeVars = theme
    ? ({
        '--an-soil-top': theme.palette.bgTop,
        '--an-soil-mid': theme.palette.bgMid,
        '--an-soil-bottom': theme.palette.bgBottom,
        '--an-tint': theme.palette.tint,
        '--an-ray': theme.palette.ray,
        '--an-dust': theme.palette.bubble,
        '--an-wall-from': theme.palette.decorA[0],
        '--an-wall-to': theme.palette.decorA[1],
        '--an-vein-from': theme.palette.decorB[0],
        '--an-vein-to': theme.palette.decorB[1],
        '--an-floor': theme.palette.floor,
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      className={`an-anthill an-anthill--${size}`}
      data-theme={theme?.id}
      style={themeVars}
      role="img"
      aria-label={`Anthill${theme ? ` (${theme.label})` : ''}, ${Math.round(light * 100)}% awake, ${inhabitants.length} inhabitants`}
    >
      {/* tinted stage: everything that brightens dark→light lives in here */}
      <div className="an-stage" style={{ filter: stageFilter }}>
        <div className="an-soil" />
        {/* tunnels carved through the earth */}
        <svg className="an-tunnels" viewBox="0 0 480 290" preserveAspectRatio="none" aria-hidden="true">
          <path d="M20 250 Q140 200 260 220 T420 150 T700 190" />
          <path d="M60 110 Q200 150 340 120 T640 150" />
          {rich && <path d="M40 60 Q160 100 300 70 T560 90" />}
        </svg>
        <BiomeDecor themeId={theme?.id} s={s} size={size} rich={rich} />
        {/* inhabitants */}
        {inhabitants.slice(0, size === 'popup' ? 6 : 12).map((inh, i) => (
          <Inhabitant_ key={inh.id} inhabitant={inh} index={i} s={s} themeId={theme?.id} />
        ))}
        {/* dust motes drifting in lit tunnels */}
        {!reducedMotion && (
          <>
            <span className="an-dust-mote" style={{ left: '24%', top: '40%', animationDuration: '7s' }} />
            <span className="an-dust-mote" style={{ left: '66%', top: '30%', animationDuration: '8.5s', animationDelay: '2.5s' }} />
          </>
        )}
      </div>
      {/* dark veil that fades as the colony "wakes up" */}
      <div className="an-veil" style={{ opacity: veilOpacity }} aria-hidden="true" />
    </div>
  );
}

/**
 * Per-biome signature decor: black = stones + root; leafcutter = fungus shelf;
 * fire = ember cracks; carpenter = wood grain panel; army = bivouac strands.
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
    case 'ant-leaf':
      return (
        <>
          <span className="an-decor an-shelf an-shelf--1" style={{ height: 14 * s }} aria-hidden="true" />
          {!popup && <span className="an-decor an-shelf an-shelf--2" style={{ height: 12 * s }} aria-hidden="true" />}
          <span className="an-decor an-root" aria-hidden="true" />
        </>
      );
    case 'ant-fire':
      return (
        <>
          <span className="an-decor an-ember an-ember--1" aria-hidden="true" />
          <span className="an-decor an-ember an-ember--2" aria-hidden="true" />
          {rich && <span className="an-decor an-ember an-ember--3" aria-hidden="true" />}
        </>
      );
    case 'ant-carpenter':
      return <span className="an-decor an-grain" aria-hidden="true" />;
    case 'ant-army':
      return (
        <>
          <span className="an-decor an-strand an-strand--1" aria-hidden="true" />
          <span className="an-decor an-strand an-strand--2" aria-hidden="true" />
        </>
      );
    case 'ant-black':
    default:
      return (
        <>
          <span className="an-decor an-stone an-stone--1" style={{ width: 26 * s, height: 16 * s }} aria-hidden="true" />
          {!popup && <span className="an-decor an-stone an-stone--2" style={{ width: 18 * s, height: 12 * s }} aria-hidden="true" />}
          <span className="an-decor an-root" aria-hidden="true" />
        </>
      );
  }
}
