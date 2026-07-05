// Generates a per-biome preview HTML (tank + the biome's full 24-inhabitant
// collection) using the REAL palettes, per-biome tier palettes and roster from
// shared — single source of truth. Run: node design/preview/gen-themes.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const readSrc = (rel) => readFileSync(resolve(root, rel), 'utf8');

// ── per-biome tier palettes (mirror tokens.ts biomeTierPalettes) ──
const base = {
  teal: { body: '#2DD4BF', fin: '#5EEAD4', accent: '#0D9488' },
  bright: { body: '#5EEAD4', fin: '#A7F3E8', accent: '#2DD4BF' },
  gold: { body: '#FFC861', fin: '#FFE3A3', accent: '#FF8A5B' },
  coral: { body: '#FF8A5B', fin: '#FFB088', accent: '#FF6B3A' },
};
const biomeTierPalettes = {
  home: base,
  reef: {
    teal: { body: '#22D3EE', fin: '#67E8F9', accent: '#0891B2' },
    bright: { body: '#F472B6', fin: '#FBCFE8', accent: '#DB2777' },
    gold: { body: '#FDE047', fin: '#FEF08A', accent: '#F59E0B' },
    coral: { body: '#FB7185', fin: '#FDA4AF', accent: '#E11D48' },
  },
  kelp: {
    teal: { body: '#4ADE80', fin: '#86EFAC', accent: '#16A34A' },
    bright: { body: '#A3E635', fin: '#D9F99D', accent: '#65A30D' },
    gold: { body: '#CA8A04', fin: '#FACC15', accent: '#854D0E' },
    coral: { body: '#EA580C', fin: '#FDBA74', accent: '#9A3412' },
  },
  frozen: {
    teal: { body: '#7DD3FC', fin: '#E0F2FE', accent: '#0EA5E9' },
    bright: { body: '#E2E8F0', fin: '#F8FAFC', accent: '#94A3B8' },
    gold: { body: '#C7D2FE', fin: '#E0E7FF', accent: '#818CF8' },
    coral: { body: '#A5F3FC', fin: '#CFFAFE', accent: '#22D3EE' },
  },
  abyss: {
    teal: { body: '#22D3EE', fin: '#A5F3FC', accent: '#06B6D4' },
    bright: { body: '#E879F9', fin: '#F5D0FE', accent: '#C026D3' },
    gold: { body: '#A3E635', fin: '#D9F99D', accent: '#65A30D' },
    coral: { body: '#C084FC', fin: '#E9D5FF', accent: '#9333EA' },
  },
};
const pal = (themeId, tier) => (biomeTierPalettes[themeId] ?? base)[tier];

// ── load THEMES + ROSTER from source (tolerant eval of the exported arrays) ──
function loadArray(rel, exportName) {
  const src = readSrc(rel);
  const start = src.indexOf(`export const ${exportName}`);
  const arrStart = src.indexOf('[', src.indexOf('=', start));
  let depth = 0,
    i = arrStart;
  for (; i < src.length; i++) {
    if (src[i] === '[') depth++;
    else if (src[i] === ']' && --depth === 0) break;
  }
  return eval('(' + src.slice(arrStart, i + 1).replace(/\bas const\b/g, '') + ')');
}
// roster.ts builds the array programmatically, so import via a tiny shim instead:
function loadRoster() {
  const src = readSrc('shared/src/worlds/aquarium/roster.ts');
  // match each biome's own ladder: `const X_LADDER = [ ... ];`
  const arrayAfter = (marker) => {
    const s = src.indexOf(marker);
    if (s < 0) throw new Error('not found: ' + marker);
    const arrStart = src.indexOf('[', s);
    let depth = 0,
      i = arrStart;
    for (; i < src.length; i++) {
      if (src[i] === '[') depth++;
      else if (src[i] === ']' && --depth === 0) break;
    }
    return eval('(' + src.slice(arrStart, i + 1) + ')');
  };
  const ladders = {
    home: arrayAfter('const HOME_LADDER ='),
    reef: arrayAfter('const REEF_LADDER ='),
    kelp: arrayAfter('const KELP_LADDER ='),
    frozen: arrayAfter('const FROZEN_LADDER ='),
    abyss: arrayAfter('const ABYSS_LADDER ='),
  };
  const specBlock = (name) => {
    const marker = `const ${name}: Spec[] = [`;
    const s = src.indexOf(marker);
    const arrStart = s + marker.length - 1; // the real opening '[' (skip Spec[]'s bracket)
    let depth = 0,
      i = arrStart;
    for (; i < src.length; i++) {
      if (src[i] === '[') depth++;
      else if (src[i] === ']' && --depth === 0) break;
    }
    return eval('(' + src.slice(arrStart, i + 1) + ')');
  };
  const biome = (themeId, specs) =>
    specs.map((s, idx) => ({ ...s, threshold: ladders[themeId][idx] ?? 0, themeId }));
  return [
    ...biome('home', specBlock('HOME')),
    ...biome('reef', specBlock('REEF')),
    ...biome('kelp', specBlock('KELP')),
    ...biome('frozen', specBlock('FROZEN')),
    ...biome('abyss', specBlock('ABYSS')),
  ];
}

const THEMES = loadArray('shared/src/worlds/aquarium/themes.ts', 'AQUARIUM_THEMES');
const ROSTER = loadRoster();

// ── species → SVG (ported from AquariumView speciesShape, facing right) ──
function speciesSvg(species, p) {
  const eye = '#0A1F2B';
  switch (species) {
    case 'jelly':
      return `<path d="M16 20a16 14 0 0132 0v3H16z" fill="${p.body}" opacity=".92"/><path d="M18 23q3 14 0 20M26 23q1 16 0 22M38 23q-1 16 0 22M46 23q3 14 0 20" stroke="${p.fin}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"/>`;
    case 'seahorse':
      return `<path d="M30 8c-7 0-11 6-10 12 1 5 6 7 6 12s-5 6-5 10h6c0-3 4-5 4-10 0-6-5-8-5-12 0-3 2-5 5-5s5 2 5 6h6c0-9-6-13-12-13z" fill="${p.body}"/><circle cx="33" cy="13" r="1.6" fill="${p.accent}"/>`;
    case 'star':
      return `<path d="M32 6l6 16 17 1-13 11 5 16-15-9-15 9 5-16-13-11 17-1z" fill="${p.body}"/>`;
    case 'turtle':
      return `<ellipse cx="30" cy="26" rx="18" ry="13" fill="${p.body}"/><path d="M30 14v24M16 26h28M20 17l20 18M40 17L20 35" stroke="${p.accent}" stroke-width="1.6" opacity=".5"/><circle cx="52" cy="22" r="5" fill="${p.body}"/><circle cx="53" cy="21" r="1.3" fill="${eye}"/>`;
    case 'octopus':
      return `<path d="M20 18a12 11 0 0124 0v8H20z" fill="${p.body}"/><path d="M22 26q-3 12-7 14M30 27q0 14-2 16M38 27q0 14 2 16M44 26q3 12 7 14" stroke="${p.body}" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="27" cy="20" r="1.6" fill="${eye}"/><circle cx="37" cy="20" r="1.6" fill="${eye}"/>`;
    case 'ray':
      return `<path d="M8 24q24-16 48 0-24 8-48 0z" fill="${p.body}"/><path d="M32 24l2 18" stroke="${p.body}" stroke-width="2.5" stroke-linecap="round"/>`;
    case 'shark':
      return `<path d="M6 26q14-12 40-8c8 1 12 4 12 4s-4 3-12 4c-26 4-40-4-40 0z" fill="${p.body}"/><path d="M30 18l6-10 2 12z" fill="${p.fin}"/><path d="M6 26l-4 6 8-3z" fill="${p.accent}"/><circle cx="48" cy="24" r="1.6" fill="${eye}"/>`;
    case 'spiky':
      return `<ellipse cx="34" cy="24" rx="14" ry="9" fill="${p.body}"/><path d="M20 24q-8-8-14-6M20 24q-8 0-14 6M48 24q8-7 14-5M48 24q8 0 14 5" stroke="${p.accent}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="42" cy="22" r="1.5" fill="${eye}"/>`;
    case 'tall':
      return `<path d="M32 6c10 6 14 12 14 18s-4 12-14 18c-3-6-3-12-3-18s0-12 3-18z" fill="${p.body}"/><path d="M30 12q-12 4-16 12 8 3 16 0zM30 36q-12-4-16-12 8-3 16 0z" fill="${p.fin}" opacity=".8"/><circle cx="40" cy="20" r="1.6" fill="${eye}"/>`;
    case 'round':
      return `<ellipse cx="34" cy="24" rx="16" ry="14" fill="${p.body}"/><path d="M20 24l-14-9v18z" fill="${p.fin}"/><circle cx="40" cy="20" r="2" fill="${eye}"/>`;
    case 'long':
      return `<path d="M6 24q12-9 36-6c8 1 16 3 16 6s-8 5-16 6c-24 3-36-6-36-6z" fill="${p.body}"/><path d="M6 24l-2 6 7-3zM6 24l-2-6 7 3z" fill="${p.fin}"/><circle cx="48" cy="22" r="1.8" fill="${eye}"/>`;
    case 'crab':
      return `<ellipse cx="32" cy="28" rx="15" ry="9" fill="${p.body}"/><path d="M20 26q-8-2-11-7M44 26q8-2 11-7" stroke="${p.body}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M9 19l-4-3 5-1zM55 19l4-3-5-1z" fill="${p.accent}"/><path d="M22 34l-5 6M28 36l-2 7M36 36l2 7M42 34l5 6" stroke="${p.body}" stroke-width="2" stroke-linecap="round"/><circle cx="27" cy="24" r="1.6" fill="${eye}"/><circle cx="37" cy="24" r="1.6" fill="${eye}"/>`;
    case 'eel':
      return `<path d="M4 24q10-10 18 0t18 0 16-1" stroke="${p.body}" stroke-width="8" fill="none" stroke-linecap="round"/><circle cx="55" cy="22" r="1.6" fill="${eye}"/>`;
    case 'swordfish':
      return `<path d="M14 24q12-8 30-5c6 1 10 3 10 5s-4 4-10 5c-18 3-30-5-30-5z" fill="${p.body}"/><path d="M54 24l10-1-10 3z" fill="${p.accent}"/><path d="M14 24l-6-2 2 4z" fill="${p.fin}"/><path d="M30 19l3-7 1 8z" fill="${p.fin}"/><circle cx="48" cy="22" r="1.6" fill="${eye}"/>`;
    case 'sunfish':
      return `<path d="M30 8c10 0 16 7 16 16s-6 16-16 16c-2 0-4 0-6-1 2-5 2-25 0-30 2-1 4-1 6-1z" fill="${p.body}"/><path d="M24 9q-10 2-12 15 6 2 12-1zM24 39q-10-2-12-15 6-2 12 1z" fill="${p.fin}" opacity=".85"/><circle cx="38" cy="20" r="2" fill="${eye}"/>`;
    case 'anglerfish':
      return `<ellipse cx="30" cy="26" rx="15" ry="13" fill="${p.body}"/><path d="M22 8q-1 8 4 12" stroke="${p.accent}" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="22" cy="7" r="3.5" fill="${p.fin}"/><path d="M18 30l4-2 3 2 4-2 3 2" stroke="${eye}" stroke-width="1.4" fill="none"/><circle cx="33" cy="22" r="2" fill="${eye}"/><path d="M44 26l8-5v10z" fill="${p.fin}"/>`;
    case 'lanternfish':
      return `<ellipse cx="34" cy="24" rx="14" ry="8" fill="${p.body}"/><path d="M22 24l-10-6v12z" fill="${p.fin}"/><circle cx="26" cy="29" r="1.3" fill="${p.fin}"/><circle cx="32" cy="30" r="1.3" fill="${p.fin}"/><circle cx="38" cy="29" r="1.3" fill="${p.fin}"/><circle cx="42" cy="22" r="1.7" fill="${eye}"/>`;
    case 'squid':
      return `<path d="M30 6q9 0 9 12v8H21v-8q0-12 9-12z" fill="${p.body}"/><path d="M24 26q-2 14-5 16M28 27q-1 15-2 17M32 27q1 15 2 17M36 26q2 14 5 16" stroke="${p.body}" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="26" cy="18" r="1.8" fill="${eye}"/><circle cx="34" cy="18" r="1.8" fill="${eye}"/>`;
    case 'crownjelly':
      return `<path d="M14 22a16 12 0 0132 0q-4 4-8 1-4 4-8 0-4 4-8 0-4 3-8-1z" fill="${p.body}" opacity=".92"/><path d="M18 24q4 18 2 22M26 25q1 19-1 23M34 25q-1 19 1 23M42 24q-4 18-2 22" stroke="${p.fin}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".65"/>`;
    case 'urchin':
      return `<circle cx="32" cy="26" r="9" fill="${p.body}"/><path d="M32 26L32 8M32 26l13-9M32 26l16 4M32 26l13 13M32 26l-13-9M32 26l-16 4M32 26l-13 13M32 26L32 44" stroke="${p.accent}" stroke-width="2" stroke-linecap="round"/>`;
    case 'crayfish':
      return `<path d="M20 24h22q5 0 5 4t-5 4H20q-4 0-4-4t4-4z" fill="${p.body}"/><path d="M47 28l8 3-8 3 4-3z" fill="${p.fin}"/><path d="M20 24q-8-3-12-9M20 32q-8 3-12 9" stroke="${p.body}" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M7 14l-4-3 6 1zM7 42l-4 3 6-1z" fill="${p.accent}"/><circle cx="40" cy="24" r="1.4" fill="${eye}"/>`;
    case 'seal':
      return `<path d="M10 28q4-12 22-12 16 0 22 6 4 3 0 6-6 4-22 4-18 0-22-4z" fill="${p.body}"/><path d="M52 24q6-2 9 1-3 4-9 3z" fill="${p.fin}"/><path d="M14 32q-3 6-1 9 4-1 6-6z" fill="${p.fin}"/><circle cx="48" cy="22" r="2" fill="${eye}"/><path d="M52 26h7M52 28h6" stroke="${p.accent}" stroke-width="1" stroke-linecap="round" opacity=".6"/>`;
    case 'penguin':
      return `<ellipse cx="30" cy="26" rx="13" ry="16" fill="${p.body}"/><ellipse cx="30" cy="28" rx="8" ry="12" fill="${p.fin}"/><path d="M30 22l5 3-5 3z" fill="${p.accent}"/><circle cx="27" cy="18" r="1.6" fill="${eye}"/><circle cx="33" cy="18" r="1.6" fill="${eye}"/><path d="M24 42l4 2M36 42l-4 2" stroke="${p.accent}" stroke-width="2" stroke-linecap="round"/>`;
    case 'snail':
      return `<path d="M14 34q0-4 6-4h18q4 0 4 4z" fill="${p.fin}"/><circle cx="34" cy="22" r="13" fill="${p.body}"/><path d="M34 22a8 8 0 10-3 6 5 5 0 102-9" stroke="${p.accent}" stroke-width="2" fill="none"/><path d="M14 30q-4-2-4-6M16 30q-3-3-2-7" stroke="${p.body}" stroke-width="2" stroke-linecap="round"/>`;
    default:
      return `<ellipse cx="36" cy="24" rx="14" ry="10" fill="${p.body}"/><path d="M24 24l-12-7v14z" fill="${p.fin}"/><path d="M36 14q-4-4-8-3M36 34q-4 4-8 3" stroke="${p.fin}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".6"/><circle cx="42" cy="21" r="1.8" fill="${eye}"/>`;
  }
}
const fishSvg = (species, themeId, tier, size = 46) =>
  `<svg width="${size}" height="${size * 0.75}" viewBox="0 0 64 48">${speciesSvg(species, pal(themeId, tier))}</svg>`;

const biomeRoster = (themeId) => ROSTER.filter((i) => i.themeId === themeId);

function tank(theme) {
  const p = theme.palette;
  const swimmers = biomeRoster(theme.id)
    .slice(0, 8)
    .map((inh, idx) => {
      const top = 14 + ((idx * 17) % 62);
      const glow =
        theme.id === 'abyss'
          ? `filter:drop-shadow(0 0 6px rgba(${p.ray},.7));`
          : theme.id === 'frozen'
            ? `filter:drop-shadow(0 0 3px rgba(${p.ray},.5)) brightness(1.05);`
            : '';
      return `<div style="position:absolute;left:${6 + ((idx * 12) % 80)}%;top:${top}%;${glow}">${fishSvg(inh.species, theme.id, inh.tier, 50)}</div>`;
    })
    .join('');
  return `<div class="tank" style="background:linear-gradient(to bottom,${p.bgTop},${p.bgMid} 55%,${p.bgBottom});">
    <div class="water" style="background:linear-gradient(to bottom,rgba(${p.tint},.16),rgba(${p.tint},.08) 50%,transparent);"></div>
    <span class="ray" style="left:24%;background:linear-gradient(to bottom,rgba(${p.ray},.3),transparent);"></span>
    <span class="ray" style="left:60%;width:12px;background:linear-gradient(to bottom,rgba(${p.ray},.3),transparent);"></span>
    ${swimmers}
    ${decor(theme)}
    <span class="bubble" style="left:18%;"></span><span class="bubble" style="left:55%;"></span>
    <div class="floor" style="background:linear-gradient(to top,${p.floor},transparent);"></div>
  </div>`;
}

// per-biome signature scenery (mirrors AquariumView BiomeDecor, simplified)
function decor(theme) {
  const p = theme.palette;
  const A = `linear-gradient(to top,${p.decorA[0]},${p.decorA[1]})`;
  const B = `linear-gradient(to top,${p.decorB[0]},${p.decorB[1]})`;
  switch (theme.id) {
    case 'reef':
      return `
        <span class="fan" style="left:26px;background:radial-gradient(circle at 50% 100%,${p.decorA[0]},${p.decorA[1]} 70%,transparent 72%)"></span>
        <span class="fan" style="right:30px;height:44px;background:radial-gradient(circle at 50% 100%,${p.decorA[0]},${p.decorA[1]} 70%,transparent 72%)"></span>
        <span class="anem" style="left:50%"><i style="background:${B}"></i><i style="height:100%;background:${B}"></i><i style="height:85%;background:${B}"></i><i style="height:100%;background:${B}"></i><i style="background:${B}"></i></span>
        <span class="coral" style="left:64px;background:${A}"></span>
        <span class="coral" style="right:70px;width:22px;height:14px;background:${A}"></span>`;
    case 'kelp':
      return `
        <span class="kelp" style="left:24px;height:96px;background:${A}"></span>
        <span class="kelp" style="left:70px;height:78px;width:7px;background:${A}"></span>
        <span class="kelp" style="right:34px;height:110px;background:${A}"></span>
        <span class="kelp" style="right:78px;height:64px;width:6px;background:${A}"></span>
        <span class="grass" style="left:46px;height:26px;background:${B}"></span>`;
    case 'frozen':
      return `
        <span class="icicle" style="left:22%;background:linear-gradient(to bottom,${p.decorA[1]},rgba(255,255,255,.1))"></span>
        <span class="icicle" style="left:52%;width:9px;background:linear-gradient(to bottom,${p.decorA[1]},rgba(255,255,255,.1))"></span>
        <span class="icicle" style="right:20%;height:40px;background:linear-gradient(to bottom,${p.decorA[1]},rgba(255,255,255,.1))"></span>
        <span class="ice" style="left:20px;background:${A}"></span>
        <span class="ice" style="right:26px;width:34px;height:12px;background:${A}"></span>
        <span class="ice" style="left:46%;width:40px;height:14px;background:${A}"></span>`;
    case 'abyss':
      return `
        <span class="vent"></span>
        <span class="crystal" style="left:76px;background:${B}"></span>
        <span class="crystal" style="right:40px;width:9px;height:18px;background:${B}"></span>
        <span class="crystal" style="right:84px;height:32px;background:${B}"></span>`;
    default: // home
      return `
        <span class="grass" style="left:30px;background:${A}"></span>
        <span class="grass" style="left:46px;height:30px;background:${B}"></span>
        <span class="grass" style="right:30px;height:54px;background:${A}"></span>
        <span class="coral" style="left:64px;background:${A}"></span>`;
  }
}

function grid(theme) {
  const cards = biomeRoster(theme.id)
    .map(
      (inh) =>
        `<div class="card">${fishSvg(inh.species, theme.id, inh.tier, 46)}<div class="label">${inh.label}</div><div class="thr">${inh.threshold} ex</div></div>`,
    )
    .join('');
  return `<div class="grid">${cards}</div>`;
}

const sections = THEMES.map((t) => {
  const lock = t.unlockAtPct === 0 ? 'Default · free' : `Unlock at ${t.unlockAtPct}% of previous biome${t.proOnly ? ' · Pro' : ''}`;
  return `<section>
    <div class="head"><h2>${t.glyph} ${t.label}</h2><span class="lock">${lock}</span></div>
    <p class="tag">${t.tagline}</p>
    ${tank(t)}
    <h3>Collection — ${biomeRoster(t.id).length} species (restart from 0)</h3>
    ${grid(t)}
  </section>`;
}).join('');

const html = `<!doctype html><html><head><meta charset="utf-8"><style>
  :root{--text-high:#EAF6F4;--text-mid:#9DB8B5;--text-low:#5E7B78;--bg-deep:#0A1F2B;--bg-el:#0E2A2E;--border:rgba(255,255,255,.07);--sun:#FFC861;--teal:#2DD4BF}
  *{box-sizing:border-box}
  body{margin:0;background:#071019;color:var(--text-high);font-family:Inter,system-ui,sans-serif;padding:28px 32px}
  h1{font-size:24px;margin:0 0 6px}
  .intro{color:var(--text-mid);font-size:13px;margin-bottom:28px;max-width:880px}
  section{margin-bottom:40px;background:var(--bg-deep);border:1px solid var(--border);border-radius:18px;padding:20px}
  .head{display:flex;align-items:center;justify-content:space-between}
  h2{font-size:19px;margin:0}
  .lock{font-size:12px;font-weight:700;color:var(--sun)}
  .tag{color:var(--text-low);font-size:13px;margin:4px 0 14px}
  h3{font-size:13px;color:var(--text-mid);margin:18px 0 12px;font-weight:600}
  .tank{position:relative;width:100%;aspect-ratio:16/7;border-radius:14px;overflow:hidden}
  .water{position:absolute;inset:0}
  .ray{position:absolute;top:0;width:18px;height:120px;transform:rotate(8deg);border-radius:0 0 10px 10px}
  .grass{position:absolute;bottom:0;width:7px;height:48px;border-radius:4px 4px 2px 2px}
  .fan{position:absolute;bottom:6px;width:30px;height:56px;border-radius:50% 50% 0 0;-webkit-mask:repeating-conic-gradient(from 0deg at 50% 100%,#000 0 9deg,transparent 9deg 16deg);mask:repeating-conic-gradient(from 0deg at 50% 100%,#000 0 9deg,transparent 9deg 16deg)}
  .anem{position:absolute;bottom:4px;width:26px;display:flex;justify-content:center;gap:2px;height:30px}
  .anem i{width:4px;height:70%;align-self:flex-end;border-radius:4px 4px 0 0}
  .coral{position:absolute;bottom:5px;width:30px;height:18px;border-radius:50% 50% 40% 40%/70% 70% 30% 30%;opacity:.9}
  .kelp{position:absolute;bottom:0;width:9px;border-radius:6px 6px 2px 2px;transform:rotate(-4deg)}
  .icicle{position:absolute;top:0;width:12px;height:34px;clip-path:polygon(0 0,100% 0,50% 100%);opacity:.85}
  .ice{position:absolute;bottom:4px;width:46px;height:16px;border:1px solid rgba(255,255,255,.4);border-radius:4px;opacity:.92;transform:skewX(-12deg)}
  .vent{position:absolute;bottom:4px;left:46px;width:18px;height:30px;background:linear-gradient(to top,#1a1530,#0a0818);border-radius:4px 4px 0 0}
  .crystal{position:absolute;bottom:5px;width:12px;height:26px;clip-path:polygon(50% 0,100% 100%,0 100%);filter:drop-shadow(0 0 7px rgba(140,200,255,.7))}
  .bubble{position:absolute;bottom:50px;width:5px;height:5px;border-radius:50%;background:rgba(255,255,255,.4)}
  .floor{position:absolute;left:0;right:0;bottom:0;height:26px}
  .grid{display:grid;grid-template-columns:repeat(8,1fr);gap:9px}
  .card{position:relative;background:var(--bg-el);border:1px solid var(--border);border-radius:11px;padding:11px 6px;display:flex;flex-direction:column;align-items:center;gap:5px}
  .label{font-size:9.5px;font-weight:600;text-align:center;line-height:1.15}
  .thr{font-size:8.5px;color:var(--text-low)}
</style></head><body>
  <h1>SoleUp — Aquarium biomes preview</h1>
  <div class="intro">5 biomes, each a COMPLETE collection of 24 inhabitants whose thresholds restart from 0. You unlock the next biome by completing a % of the previous one. Each biome has its own bold palette and its own native species — colours come from per-biome tier palettes, so the same tier looks different in every biome.</div>
  ${sections}
</body></html>`;

writeFileSync(resolve(here, 'themes-preview.html'), html);
console.log('wrote themes-preview.html ·', THEMES.length, 'biomes ·', ROSTER.length, 'inhabitants');
