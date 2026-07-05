'use client';

import { isWorldUnlocked, listWorlds, type WorldType } from '@soleup/shared';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

/**
 * World selector. Lists every world (Aquarium is free; Garden/Anthill/Hive are
 * Pro). Unlocked worlds switch the active world (persisted to /api/settings, then
 * the page re-renders the new world + its biomes); Pro-locked worlds show an
 * upgrade nudge. World-agnostic: it reads the registry, so new worlds appear here
 * automatically.
 */
export function WorldSelector({
  activeWorld,
  isPro,
}: {
  activeWorld: WorldType;
  isPro: boolean;
}) {
  const router = useRouter();
  const worlds = listWorlds();
  const [busy, setBusy] = useState<string | null>(null);

  const select = async (type: WorldType) => {
    if (type === activeWorld) return;
    setBusy(type);
    try {
      await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: { activeWorld: type } }),
      });
      router.refresh();
    } finally {
      setBusy(null);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <p style={chrome}>World</p>
      <div className="su-theme-grid" style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {worlds.map((w) => {
          const unlocked = isWorldUnlocked(w, isPro);
          const active = w.type === activeWorld;
          return (
            <button
              key={w.type}
              type="button"
              disabled={!unlocked || busy !== null}
              onClick={() => (unlocked ? select(w.type) : router.push('/pricing'))}
              title={unlocked ? w.tagline : 'Unlock with Pro'}
              style={{
                position: 'relative',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: 4,
                minWidth: 150,
                textAlign: 'left',
                padding: '10px 13px',
                borderRadius: 12,
                cursor: unlocked ? 'pointer' : 'pointer',
                background: active ? 'rgba(255,138,91,0.12)' : 'var(--bg-base)',
                border: `1px solid ${active ? 'var(--brand)' : 'var(--border)'}`,
                opacity: unlocked ? 1 : 0.7,
                transition: 'all 160ms ease',
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                <span style={{ fontSize: 16 }}>{w.glyph}</span>
                <span
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: unlocked ? 'var(--text-high)' : 'var(--text-mid)',
                  }}
                >
                  {w.label}
                </span>
              </span>
              {unlocked ? (
                <span style={{ fontSize: 11, color: active ? 'var(--brand-bright)' : 'var(--text-low)' }}>
                  {active ? (busy === w.type ? 'Switching…' : 'Active') : w.tagline}
                </span>
              ) : (
                <span style={{ fontSize: 11, color: 'var(--sun)', fontWeight: 600 }}>🔒 Pro</span>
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
