'use client';

import {
  getWorld,
  isThemeUnlocked,
  nextTheme,
  type WorldTheme,
  type WorldType,
} from '@soleup/shared';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

/**
 * Biome selector for a world. Shows every theme as a chip: unlocked ones switch
 * the active biome (persisted to /api/world, then the page re-renders the tank);
 * locked ones show their unlock requirement (collection % + Pro). Free users who
 * reached the % still see "Pro" on Pro-gated biomes.
 *
 * World-agnostic: it just lists the world's themes, so a future hive/anthill gets
 * the same selector for its own biomes.
 */
export function ThemeSwitcher({
  world: worldType,
  activeThemeId,
  total,
  isPro,
}: {
  world: WorldType;
  activeThemeId: string;
  /** lifetime completed exercises — drives per-biome unlock gates */
  total: number;
  isPro: boolean;
}) {
  const router = useRouter();
  const world = getWorld(worldType);
  const themes = world.themes;
  const upcoming = nextTheme(world, total);
  const [busy, setBusy] = useState<string | null>(null);

  const select = async (theme: WorldTheme) => {
    if (theme.id === activeThemeId) return;
    setBusy(theme.id);
    try {
      await fetch('/api/world', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ world: worldType, activeTheme: theme.id }),
      });
      router.refresh();
    } finally {
      setBusy(null);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <p style={chrome}>Biomes</p>
      <div className="su-theme-grid" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {themes.map((t) => {
          const reached = isThemeUnlocked(world, t, total);
          const proLocked = Boolean(t.proOnly) && !isPro;
          const unlocked = reached && !proLocked;
          const active = t.id === activeThemeId;
          // for a locked biome, how far into the gating (previous) biome we are
          const gateLabel =
            upcoming && upcoming.theme.id === t.id
              ? `🔒 ${upcoming.havePct}/${t.unlockAtPct}% of previous biome${t.proOnly ? ' · Pro' : ''}`
              : proLocked && reached
                ? '🔒 Pro'
                : `🔒 ${t.unlockAtPct}% of previous biome${t.proOnly ? ' · Pro' : ''}`;
          return (
            <button
              key={t.id}
              type="button"
              disabled={!unlocked || busy !== null}
              onClick={() => unlocked && select(t)}
              title={
                unlocked
                  ? t.tagline
                  : proLocked && reached
                    ? 'Unlock with Pro'
                    : `Complete ${t.unlockAtPct}% of the previous biome`
              }
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 4,
                minWidth: 140,
                textAlign: 'left',
                padding: '10px 13px',
                borderRadius: 12,
                cursor: unlocked ? 'pointer' : 'not-allowed',
                background: active ? 'rgba(45,212,191,0.12)' : 'var(--bg-base)',
                border: `1px solid ${active ? 'var(--teal)' : 'var(--border)'}`,
                opacity: unlocked ? 1 : 0.6,
                transition: 'all 160ms ease',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ fontSize: 16 }}>{t.glyph}</span>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: unlocked ? 'var(--text-high)' : 'var(--text-mid)',
                  }}
                >
                  {t.label}
                </span>
              </span>
              {unlocked ? (
                <span style={{ fontSize: 11, color: active ? 'var(--teal)' : 'var(--text-low)' }}>
                  {active ? (busy === t.id ? 'Switching…' : 'Active') : t.tagline}
                </span>
              ) : (
                <span style={{ fontSize: 11, color: 'var(--sun)', fontWeight: 600 }}>{gateLabel}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const chrome: React.CSSProperties = {
  fontSize: 11,
  color: 'var(--text-low)',
  fontWeight: 500,
  textTransform: 'uppercase',
  letterSpacing: '0.08em',
};
