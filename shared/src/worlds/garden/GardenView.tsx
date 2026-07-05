'use client';

import { tierPaletteFor, type Tier } from '../../design/tokens';
import type { Inhabitant, WorldViewProps } from '../types';
import './garden.css';

/**
 * SVG body for one plant — shape from `species`, palette from its `tier`.
 * CONVENTION: every plant is drawn UPRIGHT, rooted at the bottom (y≈46), growing
 * up. Plants don't travel (they're rooted) — they sway in the breeze in place.
 * Leaves/petals get their own classes so they flutter inside the plant.
 */
export function plantShape(species: string, p: { body: string; fin: string; accent: string }) {
  const STEM = '#3F7A3F';
  switch (species) {
    case 'daisy':
      return (
        <>
          <path d="M32 26v20" stroke={STEM} strokeWidth="2.5" strokeLinecap="round" />
          <path className="g-leaf" d="M32 36q-8-2-10-8 8 0 10 6z" fill={STEM} style={{ transformOrigin: '32px 34px' }} />
          <g className="g-petal" style={{ transformOrigin: '32px 18px' }}>
            {Array.from({ length: 11 }).map((_, i) => {
              const a = (i / 11) * Math.PI * 2;
              const x = 32 + Math.cos(a) * 12;
              const y = 18 + Math.sin(a) * 12;
              return (
                <ellipse key={i} cx={x} cy={y} rx="5" ry="3" fill={p.body}
                  transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} />
              );
            })}
          </g>
          <circle cx="32" cy="18" r="6" fill={p.accent} />
        </>
      );
    case 'buttercup':
      return (
        <>
          <path d="M32 28v18" stroke={STEM} strokeWidth="2.4" strokeLinecap="round" />
          <path className="g-leaf" d="M32 38q7-1 9-6-6-1-9 3z" fill={STEM} style={{ transformOrigin: '32px 36px' }} />
          <g className="g-petal" style={{ transformOrigin: '32px 20px' }}>
            {Array.from({ length: 5 }).map((_, i) => {
              const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
              const x = 32 + Math.cos(a) * 9;
              const y = 20 + Math.sin(a) * 9;
              return <circle key={i} cx={x} cy={y} r="6" fill={p.body} />;
            })}
          </g>
          <circle cx="32" cy="20" r="4" fill={p.accent} />
        </>
      );
    case 'poppy':
      return (
        <>
          <path d="M32 28v18" stroke={STEM} strokeWidth="2.4" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 20px' }}>
            <path d="M32 20q-13-6-12-14 8 1 12 9z" fill={p.body} />
            <path d="M32 20q13-6 12-14-8 1-12 9z" fill={p.body} />
            <path d="M32 22q-10 4-9 12 7-1 9-8z" fill={p.fin} />
            <path d="M32 22q10 4 9 12-7-1-9-8z" fill={p.fin} />
          </g>
          <circle cx="32" cy="20" r="4" fill={p.accent} />
        </>
      );
    case 'dandelion':
      return (
        <>
          <path d="M32 30v16" stroke={STEM} strokeWidth="2.2" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 18px' }}>
            {Array.from({ length: 16 }).map((_, i) => {
              const a = (i / 16) * Math.PI * 2;
              return <line key={i} x1="32" y1="18" x2={32 + Math.cos(a) * 13} y2={18 + Math.sin(a) * 13}
                stroke={p.fin} strokeWidth="1.4" strokeLinecap="round" />;
            })}
          </g>
          <circle cx="32" cy="18" r="3.5" fill={p.body} />
        </>
      );
    case 'clover':
      return (
        <>
          <path d="M32 30v16M26 40q3-4 6-6M38 40q-3-4-6-6" stroke={STEM} strokeWidth="2" fill="none" strokeLinecap="round" />
          <g className="g-leaf" style={{ transformOrigin: '32px 22px' }}>
            <circle cx="26" cy="22" r="6" fill={p.body} />
            <circle cx="38" cy="22" r="6" fill={p.body} />
            <circle cx="32" cy="14" r="6" fill={p.body} />
            <circle cx="32" cy="22" r="2.5" fill={p.accent} />
          </g>
        </>
      );
    case 'bluebell':
      return (
        <>
          <path d="M34 12v34" stroke={STEM} strokeWidth="2.2" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '34px 14px' }}>
            {[18, 26, 34].map((y, i) => (
              <path key={i} d={`M30 ${y}q-2 6 4 7 6-1 4-7z`} fill={i % 2 ? p.fin : p.body} />
            ))}
          </g>
        </>
      );
    case 'thistle':
      return (
        <>
          <path d="M32 28v18" stroke={STEM} strokeWidth="2.4" strokeLinecap="round" />
          <ellipse cx="32" cy="24" rx="7" ry="6" fill={p.accent} />
          <g className="g-petal" style={{ transformOrigin: '32px 18px' }}>
            {Array.from({ length: 9 }).map((_, i) => {
              const a = (i / 9) * Math.PI - Math.PI;
              return <line key={i} x1="32" y1="22" x2={32 + Math.cos(a) * 10} y2={22 + Math.sin(a) * 10}
                stroke={p.body} strokeWidth="2" strokeLinecap="round" />;
            })}
          </g>
        </>
      );
    case 'umbel': // yarrow / cowslip / fennel — flat cluster on a stem
      return (
        <>
          <path d="M32 26v20M32 34q-7 1-9-3M32 38q7 1 9-3" stroke={STEM} strokeWidth="2" fill="none" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 18px' }}>
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              const x = 32 + Math.cos(a) * (i % 2 ? 11 : 7);
              const y = 17 + Math.sin(a) * (i % 2 ? 6 : 4);
              return <circle key={i} cx={x} cy={y} r="2.4" fill={p.body} />;
            })}
          </g>
        </>
      );
    case 'spire': // foxglove / hollyhock / snapdragon / delphinium / lupine
      return (
        <>
          <path d="M32 12v34" stroke={STEM} strokeWidth="2.6" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 30px' }}>
            {Array.from({ length: 6 }).map((_, i) => {
              const y = 14 + i * 5;
              const w = 4 + i * 0.8;
              return (
                <g key={i}>
                  <ellipse cx={32 - w} cy={y} rx="3.5" ry="3" fill={i % 2 ? p.fin : p.body} />
                  <ellipse cx={32 + w} cy={y} rx="3.5" ry="3" fill={i % 2 ? p.body : p.fin} />
                </g>
              );
            })}
          </g>
        </>
      );
    case 'rose':
      return (
        <>
          <path d="M32 36v10" stroke={STEM} strokeWidth="2.6" strokeLinecap="round" />
          <path className="g-leaf" d="M32 42q6-1 8-5-6-1-8 3z" fill={STEM} style={{ transformOrigin: '32px 40px' }} />
          <g className="g-petal" style={{ transformOrigin: '32px 22px' }}>
            <path d="M32 10c8 0 13 6 13 13s-6 13-13 13-13-5-13-13 5-13 13-13z" fill={p.body} />
            <path d="M32 14a9 9 0 019 9 6 6 0 01-9 5 6 6 0 01-9-5 9 9 0 019-9z" fill={p.fin} opacity="0.85" />
            <circle cx="32" cy="22" r="4" fill={p.accent} />
          </g>
        </>
      );
    case 'bud':
      return (
        <>
          <path d="M32 30v16" stroke={STEM} strokeWidth="2.4" strokeLinecap="round" />
          <path className="g-leaf" d="M32 38q6-1 8-5-6-1-8 3z" fill={STEM} style={{ transformOrigin: '32px 36px' }} />
          <g className="g-petal" style={{ transformOrigin: '32px 22px' }}>
            <path d="M32 12q9 4 9 13t-9 11q-9-2-9-11t9-13z" fill={p.body} />
            <path d="M32 16q4 3 4 9t-4 8q-4-2-4-8t4-9z" fill={p.fin} opacity="0.8" />
          </g>
        </>
      );
    case 'peony':
      return (
        <>
          <path d="M32 30v16" stroke={STEM} strokeWidth="2.6" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 20px' }}>
            {Array.from({ length: 10 }).map((_, i) => {
              const a = (i / 10) * Math.PI * 2;
              const x = 32 + Math.cos(a) * 10;
              const y = 20 + Math.sin(a) * 10;
              return <circle key={i} cx={x} cy={y} r="5.5" fill={i % 2 ? p.fin : p.body} />;
            })}
            <circle cx="32" cy="20" r="6" fill={p.fin} />
            <circle cx="32" cy="20" r="3" fill={p.accent} />
          </g>
        </>
      );
    case 'tulip':
      return (
        <>
          <path d="M32 24v22" stroke={STEM} strokeWidth="2.6" strokeLinecap="round" />
          <path className="g-leaf" d="M32 34q9-1 12-7-7-2-12 4z" fill={STEM} style={{ transformOrigin: '32px 32px' }} />
          <g className="g-petal" style={{ transformOrigin: '32px 20px' }}>
            <path d="M22 20q0-12 10-12t10 12q0 4-4 4-2-5-6-5t-6 5q-4 0-4-4z" fill={p.body} />
            <path d="M28 12q4 8 4 12M36 12q-4 8-4 12" stroke={p.accent} strokeWidth="1.4" fill="none" opacity="0.5" />
          </g>
        </>
      );
    case 'dahlia':
      return (
        <>
          <path d="M32 30v16" stroke={STEM} strokeWidth="2.4" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 20px' }}>
            {Array.from({ length: 12 }).map((_, i) => {
              const a = (i / 12) * Math.PI * 2;
              const x = 32 + Math.cos(a) * 11;
              const y = 20 + Math.sin(a) * 11;
              return <path key={i} d={`M32 20 L${x} ${y}`} stroke={p.body} strokeWidth="4.5" strokeLinecap="round" />;
            })}
            {Array.from({ length: 8 }).map((_, i) => {
              const a = (i / 8) * Math.PI * 2 + 0.3;
              const x = 32 + Math.cos(a) * 6;
              const y = 20 + Math.sin(a) * 6;
              return <path key={'i' + i} d={`M32 20 L${x} ${y}`} stroke={p.fin} strokeWidth="3" strokeLinecap="round" />;
            })}
            <circle cx="32" cy="20" r="3" fill={p.accent} />
          </g>
        </>
      );
    case 'iris':
      return (
        <>
          <path d="M32 22v24" stroke={STEM} strokeWidth="2.4" strokeLinecap="round" />
          <path className="g-leaf" d="M28 46q-2-22 2-30M36 46q2-22-2-30" stroke={STEM} strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 18px' }}>
            <path d="M32 18q-10 2-10 12 6 0 10-6zM32 18q10 2 10 12-6 0-10-6z" fill={p.body} />
            <path d="M32 8q-4 4-4 10 4 1 4-2 0 3 4 2 0-6-4-10z" fill={p.fin} />
          </g>
        </>
      );
    case 'lily':
      return (
        <>
          <path d="M32 26v20" stroke={STEM} strokeWidth="2.4" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 20px' }}>
            {Array.from({ length: 6 }).map((_, i) => {
              const a = (i / 6) * Math.PI * 2 - Math.PI / 2;
              const x = 32 + Math.cos(a) * 11;
              const y = 20 + Math.sin(a) * 11;
              return <ellipse key={i} cx={x} cy={y} rx="3.5" ry="8" fill={p.body}
                transform={`rotate(${(a * 180) / Math.PI + 90} ${x} ${y})`} />;
            })}
            <circle cx="32" cy="20" r="3" fill={p.accent} />
          </g>
        </>
      );
    case 'pompom': // hydrangea / allium / chrysanthemum / protea — ball of florets
      return (
        <>
          <path d="M32 30v16" stroke={STEM} strokeWidth="2.4" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 20px' }}>
            {Array.from({ length: 14 }).map((_, i) => {
              const a = (i / 14) * Math.PI * 2;
              const r = i % 2 ? 11 : 7;
              return <circle key={i} cx={32 + Math.cos(a) * r} cy={20 + Math.sin(a) * r} r="3.6"
                fill={i % 3 ? p.body : p.fin} />;
            })}
            <circle cx="32" cy="20" r="4" fill={p.fin} />
          </g>
        </>
      );
    case 'lavender':
      return (
        <>
          <path d="M26 46q4-16 4-22M38 46q-4-16-4-22M32 46V18" stroke={STEM} strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 30px' }}>
            {([[26, 22], [38, 22], [32, 16]] as const).map(([x, y], k) =>
              Array.from({ length: 5 }).map((_, i) => (
                <circle key={`${k}-${i}`} cx={x} cy={y - i * 4} r={3 - i * 0.3} fill={i % 2 ? p.fin : p.body} />
              )),
            )}
          </g>
        </>
      );
    case 'orchid':
      return (
        <>
          <path d="M34 16v30" stroke={STEM} strokeWidth="2.2" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 22px' }}>
            {[16, 24, 32].map((y, i) => (
              <g key={i}>
                <ellipse cx={26} cy={y} rx="5" ry="3.5" fill={p.body} />
                <ellipse cx={38} cy={y} rx="5" ry="3.5" fill={p.body} />
                <ellipse cx={32} cy={y + 1} rx="3.5" ry="4" fill={p.fin} />
                <circle cx={32} cy={y} r="1.6" fill={p.accent} />
              </g>
            ))}
          </g>
        </>
      );
    case 'lotus':
      return (
        <>
          <path d="M32 32v14" stroke={STEM} strokeWidth="2.4" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 24px' }}>
            <path d="M32 24q-14 0-14-10 8-2 14 6 6-8 14-6 0 10-14 10z" fill={p.body} />
            <path d="M32 24q-8 0-9-8 5-1 9 4 4-5 9-4-1 8-9 8z" fill={p.fin} />
            <path d="M20 24q-6 0-7-5M44 24q6 0 7-5" stroke={p.body} strokeWidth="3" fill="none" strokeLinecap="round" opacity="0.7" />
          </g>
        </>
      );
    case 'hibiscus':
      return (
        <>
          <path d="M32 30v16" stroke={STEM} strokeWidth="2.4" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 20px' }}>
            {Array.from({ length: 5 }).map((_, i) => {
              const a = (i / 5) * Math.PI * 2 - Math.PI / 2;
              const x = 32 + Math.cos(a) * 9;
              const y = 20 + Math.sin(a) * 9;
              return <circle key={i} cx={x} cy={y} r="7" fill={p.body} />;
            })}
            <circle cx="32" cy="20" r="5" fill={p.fin} />
            <line x1="32" y1="20" x2="32" y2="8" stroke={p.accent} strokeWidth="1.6" />
            <circle cx="32" cy="8" r="2" fill={p.accent} />
          </g>
        </>
      );
    case 'heliconia': // bird of paradise / ginger — sharp angular bracts
      return (
        <>
          <path d="M30 46V18" stroke={STEM} strokeWidth="2.6" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '30px 30px' }}>
            <path d="M30 30l14-6-2 6 8-2-4 6 6 0-10 6-12-4z" fill={p.body} />
            <path d="M30 22l10-4-2 5 7-1-9 5-8-2z" fill={p.fin} />
            <path d="M30 30q6-1 10 2" stroke={p.accent} strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        </>
      );
    case 'monstera': // big split leaf
      return (
        <>
          <path d="M32 46V30" stroke={STEM} strokeWidth="2.6" strokeLinecap="round" />
          <g className="g-leaf" style={{ transformOrigin: '32px 30px' }}>
            <path d="M32 32q-16-2-16-16 0-6 4-8 4 4 5 2t5 0 5 2 5 0 5-2q4 2 4 8 0 14-16 16z" fill={p.body} />
            <path d="M32 16v14M24 20l4 6M40 20l-4 6M22 26l5 3M42 26l-5 3" stroke={p.accent} strokeWidth="1.4" opacity="0.5" />
          </g>
        </>
      );
    case 'palm':
      return (
        <>
          <path d="M32 46V16" stroke="#6B4A2A" strokeWidth="3.5" strokeLinecap="round" />
          <g className="g-leaf" style={{ transformOrigin: '32px 16px' }}>
            {([-1, -0.5, 0, 0.5, 1] as const).map((d, i) => (
              <path key={i} d={`M32 16q${d * 22} ${4 + Math.abs(d) * 4} ${d * 26} ${14}`} stroke={p.body}
                strokeWidth="4" fill="none" strokeLinecap="round" />
            ))}
            <path d="M32 16q0-8 0-10" stroke={p.body} strokeWidth="4" strokeLinecap="round" />
          </g>
        </>
      );
    case 'bromeliad':
      return (
        <>
          <g className="g-leaf" style={{ transformOrigin: '32px 44px' }}>
            {([-1, -0.4, 0.4, 1] as const).map((d, i) => (
              <path key={i} d={`M32 44q${d * 10} -10 ${d * 14} -28`} stroke={p.fin} strokeWidth="5" fill="none" strokeLinecap="round" />
            ))}
            <path d="M32 44V14" stroke={p.body} strokeWidth="5" strokeLinecap="round" />
          </g>
          <g className="g-petal" style={{ transformOrigin: '32px 16px' }}>
            <path d="M32 16q-6-2-6-8 4 0 6 4 2-4 6-4 0 6-6 8z" fill={p.body} />
          </g>
        </>
      );
    case 'pitcher':
      return (
        <>
          <path d="M32 46V26" stroke={STEM} strokeWidth="2.2" strokeLinecap="round" />
          <g className="g-leaf" style={{ transformOrigin: '32px 30px' }}>
            <path d="M28 26q-3 14 4 18 7-4 4-18z" fill={p.body} />
            <path d="M27 26q5-3 10 0-2 3-5 3t-5-3z" fill={p.accent} />
            <path d="M37 24q4-4 2-8" stroke={p.accent} strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        </>
      );
    case 'flytrap':
      return (
        <>
          <path d="M26 46q4-12 6-16M38 46q-4-12-6-16" stroke={STEM} strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <g className="g-leaf" style={{ transformOrigin: '32px 24px' }}>
            <path d="M32 24q-10-2-10-10 5 2 10 6zM32 24q10-2 10-10-5 2-10 6z" fill={p.body} />
            <path d="M22 14l3 6M42 14l-3 6M24 16l3 5M40 16l-3 5" stroke={p.accent} strokeWidth="1.4" strokeLinecap="round" />
          </g>
        </>
      );
    case 'wisteria': // hanging clusters
      return (
        <>
          <path d="M20 6q12 4 24 0" stroke="#6B4A2A" strokeWidth="3" fill="none" strokeLinecap="round" />
          <g className="g-petal" style={{ transformOrigin: '32px 8px' }}>
            {[16, 26, 36, 46].map((x, k) => (
              <g key={k}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <circle key={i} cx={x} cy={10 + i * 5} r={3 - i * 0.3} fill={i % 2 ? p.fin : p.body} />
                ))}
              </g>
            ))}
          </g>
        </>
      );
    case 'climber': // climbing rose / sweet pea / honeysuckle on a trellis
      return (
        <>
          <path d="M22 46V8M42 46V8M22 18h20M22 30h20" stroke="#6B4A2A" strokeWidth="2" opacity="0.6" />
          <g className="g-petal" style={{ transformOrigin: '32px 24px' }}>
            {([[22, 14], [42, 22], [22, 34], [42, 10], [32, 26]] as const).map(([x, y], i) => (
              <g key={i}>
                <circle cx={x} cy={y} r="4.5" fill={p.body} />
                <circle cx={x} cy={y} r="2" fill={p.accent} />
              </g>
            ))}
          </g>
        </>
      );
    case 'bush':
      return (
        <g className="g-leaf" style={{ transformOrigin: '32px 44px' }}>
          <ellipse cx="32" cy="34" rx="17" ry="13" fill={p.body} />
          <ellipse cx="22" cy="38" rx="9" ry="8" fill={p.body} />
          <ellipse cx="42" cy="38" rx="9" ry="8" fill={p.body} />
          <ellipse cx="32" cy="32" rx="13" ry="9" fill={p.fin} opacity="0.35" />
        </g>
      );
    case 'moss':
      return (
        <g className="g-leaf" style={{ transformOrigin: '32px 44px' }}>
          <path d="M10 44q4-10 22-10t22 10z" fill={p.body} />
          <path d="M10 44q4-10 22-10t22 10z" fill={p.fin} opacity="0.3" />
          {Array.from({ length: 7 }).map((_, i) => (
            <line key={i} x1={14 + i * 6} y1="40" x2={14 + i * 6} y2="34" stroke={p.accent} strokeWidth="1.4" strokeLinecap="round" />
          ))}
        </g>
      );
    case 'grass':
      return (
        <g className="g-leaf" style={{ transformOrigin: '32px 46px' }}>
          {([-12, -7, -2, 3, 8, 13] as const).map((d, i) => (
            <path key={i} d={`M${32 + d} 46q${d * 0.3} -16 ${d * 0.5} -24`} stroke={i % 2 ? p.fin : p.body}
              strokeWidth="2.4" fill="none" strokeLinecap="round" />
          ))}
        </g>
      );
    case 'fern':
      return (
        <g className="g-leaf" style={{ transformOrigin: '32px 46px' }}>
          <path d="M32 46q0-22 0-34" stroke={p.body} strokeWidth="3" fill="none" strokeLinecap="round" />
          {Array.from({ length: 7 }).map((_, i) => {
            const y = 14 + i * 4.5;
            const l = 11 - i * 1.1;
            return <path key={i} d={`M32 ${y}q-${l} -2 -${l + 2} -5M32 ${y}q${l} -2 ${l + 2} -5`}
              stroke={p.body} strokeWidth="2.4" fill="none" strokeLinecap="round" />;
          })}
        </g>
      );
    case 'bamboo':
      return (
        <>
          <path d="M28 46V8M38 46V12" stroke={p.body} strokeWidth="4" strokeLinecap="round" />
          <path d="M26 36h4M26 24h4M26 14h4M36 38h4M36 26h4" stroke={p.accent} strokeWidth="1.6" />
          <g className="g-leaf" style={{ transformOrigin: '33px 10px' }}>
            <path d="M30 12q-8-4-12 0 5 4 12 1zM38 14q8-4 12 0-5 4-12 1z" fill={p.fin} />
          </g>
        </>
      );
    case 'bonsai':
      return (
        <>
          <path d="M32 46q-2-12 0-18 2-4 6-6" stroke="#6B4A2A" strokeWidth="4" fill="none" strokeLinecap="round" />
          <g className="g-leaf" style={{ transformOrigin: '36px 18px' }}>
            <ellipse cx="40" cy="18" rx="11" ry="7" fill={p.body} />
            <ellipse cx="26" cy="22" rx="8" ry="5" fill={p.body} />
            <ellipse cx="40" cy="18" rx="11" ry="7" fill={p.fin} opacity="0.3" />
          </g>
        </>
      );
    case 'tree':
    default:
      return (
        <>
          <path d="M32 46V20" stroke="#6B4A2A" strokeWidth="4" strokeLinecap="round" />
          <g className="g-leaf" style={{ transformOrigin: '32px 22px' }}>
            <circle cx="22" cy="20" r="9" fill={p.body} />
            <circle cx="42" cy="20" r="9" fill={p.body} />
            <circle cx="32" cy="13" r="12" fill={p.body} />
            <circle cx="32" cy="13" r="12" fill={p.fin} opacity="0.22" />
          </g>
        </>
      );
  }
}

/** One rooted plant on the meadow, drawn by its own species + tier, swaying. */
function Plant({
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
  // spread plants across the meadow; bigger ones (trees) read better lower/back
  const left = 6 + ((index * 23) % 88);
  const baseTop = 56 + ((index * 13) % 30); // anchored on the grass band
  const sway = 3 + (index % 3); // s
  const delay = (index * 0.6) % 4;
  const w = 58 * s;
  const name = inhabitant.nickname || inhabitant.label;
  return (
    <div
      className="gd-plant"
      style={{ left: `${left}%`, top: `${baseTop}%`, width: w }}
    >
      {inhabitant.showName && name && (
        <span className="gd-nametag" style={{ fontSize: 9 * s }}>{name}</span>
      )}
      <svg
        className="gd-sway"
        width={w}
        height={w * 0.75}
        viewBox="0 0 64 48"
        fill="none"
        aria-hidden="true"
        style={{ animationDuration: `${sway}s`, animationDelay: `${delay}s` }}
      >
        {plantShape(inhabitant.species, p)}
      </svg>
    </div>
  );
}

/**
 * Garden view — the plant world. Timer mechanic is its OWN (not the aquarium's
 * top-down cleaning band, see CLAUDE.md gotcha #25):
 *  - the SUN rises in an arc (bottom-left → top → bottom-right) driven by progress
 *  - ONLY the plants go from grey/desaturated → vivid as the sun shines; the sky
 *    + meadow background stay constant (founder decision)
 *  - at rest the plant vividness reflects `clarity` (consistency).
 * Plant colours live ONLY here (brand stays orange).
 */
export function GardenView({
  clarity,
  inhabitants,
  progress,
  theme,
  sessionActive = false,
  size = 'dashboard',
  reducedMotion = false,
  rich = false,
}: WorldViewProps) {
  // 0-1 "sunlight": during a session the timer drives it from 0; at rest = clarity.
  const light = sessionActive ? progress : clarity;
  const s = size === 'popup' ? 0.78 : size === 'hero' ? 1.2 : 1;

  // sun travels a full arc; arc peaks at midday (progress 0.5)
  const arc = Math.sin(Math.max(0, Math.min(1, light)) * Math.PI);
  const sunX = 6 + light * 88; // %
  const sunY = 92 - arc * 80; // % (low at ends, high at midday) within the scene
  // plants: desaturated/dark → vivid. background untouched.
  const plantFilter = `saturate(${(0.1 + light * 1.15).toFixed(2)}) brightness(${(0.78 + light * 0.42).toFixed(2)})`;

  const themeVars = theme
    ? ({
        '--gd-sky-top': theme.palette.bgTop,
        '--gd-sky-mid': theme.palette.bgMid,
        '--gd-field': theme.palette.bgBottom,
        '--gd-tint': theme.palette.tint,
        '--gd-ray': theme.palette.ray,
        '--gd-mote': theme.palette.bubble,
        '--gd-decor-a-from': theme.palette.decorA[0],
        '--gd-decor-a-to': theme.palette.decorA[1],
        '--gd-decor-b-from': theme.palette.decorB[0],
        '--gd-decor-b-to': theme.palette.decorB[1],
        '--gd-soil': theme.palette.floor,
      } as React.CSSProperties)
    : undefined;

  return (
    <div
      className={`gd-garden gd-garden--${size}`}
      data-theme={theme?.id}
      style={themeVars}
      role="img"
      aria-label={`Garden${theme ? ` (${theme.label})` : ''}, ${Math.round(light * 100)}% in bloom, ${inhabitants.length} plants`}
    >
      {/* fixed background: thin sky strip + meadow (never recoloured by the timer) */}
      <div className="gd-sky" />
      <div className="gd-field" />
      <div className="gd-grass-texture" aria-hidden="true" />

      {/* drifting clouds in the sky strip */}
      {!reducedMotion && (
        <>
          <span className="gd-cloud gd-cloud--1" aria-hidden="true" />
          <span className="gd-cloud gd-cloud--2" aria-hidden="true" />
        </>
      )}

      {/* the rising sun + its warm glow (the timer) */}
      <span
        className="gd-sunglow"
        style={{ opacity: arc * 0.9 } as React.CSSProperties}
        aria-hidden="true"
      />
      <span
        className="gd-sun"
        style={{ left: `${sunX}%`, top: `${sunY}%`, opacity: arc, width: 46 * s, height: 46 * s }}
        aria-hidden="true"
      />

      {/* biome signature decor (back layer) */}
      <BiomeDecor themeId={theme?.id} s={s} size={size} rich={rich} />

      {/* the plants — only these go grey→vivid with the light */}
      <div className="gd-plants" style={{ filter: plantFilter }}>
        {inhabitants.slice(0, size === 'popup' ? 6 : 12).map((inh, i) => (
          <Plant key={inh.id} inhabitant={inh} index={i} s={s} themeId={theme?.id} />
        ))}
      </div>

      {/* floating pollen/petal motes */}
      {!reducedMotion && (
        <>
          <span className="gd-mote" style={{ left: '20%', bottom: 60, animationDuration: '6s' }} />
          <span className="gd-mote" style={{ left: '64%', bottom: 80, animationDuration: '7.5s', animationDelay: '2s' }} />
          {rich && <span className="gd-mote" style={{ left: '44%', bottom: 70, animationDuration: '6.8s', animationDelay: '3.4s' }} />}
        </>
      )}
    </div>
  );
}

/**
 * Per-biome signature decor so each garden feels like a place: meadow = scattered
 * grass tufts; rose = a trellis arch; cottage = a picket fence; zen = raked sand
 * lines + a stone; tropical = glass-house panes + a giant leaf. Colours from the
 * biome palette (`--gd-decor-*`/`--gd-soil`).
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
    case 'garden-rose':
      return (
        <span className="gd-decor gd-arch" aria-hidden="true">
          <i /><i /><i />
        </span>
      );
    case 'garden-cottage':
      return (
        <span className="gd-decor gd-fence" aria-hidden="true">
          {Array.from({ length: popup ? 5 : 9 }).map((_, i) => <i key={i} />)}
        </span>
      );
    case 'garden-zen':
      return (
        <>
          <span className="gd-decor gd-sand" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="gd-decor gd-stone gd-stone--1" aria-hidden="true" />
          {!popup && <span className="gd-decor gd-stone gd-stone--2" aria-hidden="true" />}
        </>
      );
    case 'garden-tropical':
      return (
        <>
          <span className="gd-decor gd-glass" aria-hidden="true"><i /><i /><i /><i /></span>
          <span className="gd-decor gd-bigleaf gd-bigleaf--1" style={{ height: 64 * s }} aria-hidden="true" />
          {!popup && <span className="gd-decor gd-bigleaf gd-bigleaf--2" style={{ height: 50 * s }} aria-hidden="true" />}
        </>
      );
    case 'garden-meadow':
    default:
      return (
        <>
          <span className="gd-decor gd-tuft gd-tuft--1" style={{ height: 22 * s }} aria-hidden="true" />
          <span className="gd-decor gd-tuft gd-tuft--2" style={{ height: 30 * s }} aria-hidden="true" />
          {!popup && <span className="gd-decor gd-tuft gd-tuft--3" style={{ height: 18 * s }} aria-hidden="true" />}
          {rich && <span className="gd-decor gd-tuft gd-tuft--4" style={{ height: 26 * s }} aria-hidden="true" />}
        </>
      );
  }
}
