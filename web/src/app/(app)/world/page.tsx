import { AquariumWidget } from '@/components/AquariumWidget';
import { Button } from '@/components/ui';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { WorldSelector } from '@/components/WorldSelector';
import { WorldCustomizer } from '@/components/WorldCustomizer';
import { getAppData } from '@/lib/appData';
import { isPro } from '@/lib/pro';
import { InhabitantIcon } from '@soleup/shared';
import {
  clarityFromSessions,
  daysAgo,
  FREE_INHABITANT_LIMIT,
  getTheme,
  getWorld,
  nextTheme,
  nextUnlock,
  sessionsInRange,
  themeCollectionPct,
  themeInhabitants,
  themeRoster,
} from '@soleup/shared';

export default async function WorldPage() {
  const { profile, sessions, settings, worldState, totalCompleted } = await getAppData();
  const pro = isPro(profile);
  const total = totalCompleted;
  const world = getWorld(settings.activeWorld);

  // active biome (falls back to the world's default) — each biome is its own
  // complete 24-inhabitant collection; the next biome unlocks at a % of this one.
  const theme = getTheme(world, worldState.activeTheme);
  const biomeRoster = themeRoster(world, theme.id);
  const next = nextUnlock({ ...world, inhabitants: biomeRoster }, total);
  const upcomingTheme = nextTheme(world, total);
  const collectionPct = themeCollectionPct(world, theme.id, total);

  const nicknames = worldState.nicknames ?? {};
  const showInTank = worldState.showInTank ?? {};
  const unlockedList = themeInhabitants(world, theme.id, total);

  const visibleLimit = pro ? biomeRoster.length : FREE_INHABITANT_LIMIT;
  const unlockedCount = unlockedList.length;
  const toDiscover = biomeRoster.length - unlockedCount;
  const completePct = biomeRoster.length
    ? Math.round((unlockedCount / biomeRoster.length) * 100)
    : 0;
  // Water clarity reflects recent consistency: completed exercises clean more
  // than skips dirty (pro-positive 60/40 weighting). Window = last 14 days.
  const now = new Date();
  const recent = sessionsInRange(sessions, daysAgo(14, now), now);
  const clarity = clarityFromSessions(recent);
  const clarityBars = Math.round(clarity * 5);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
      {/* header row */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <h1
            className="su-display"
            style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-high)', lineHeight: 1.1 }}
          >
            {worldState.name ?? world.label}
          </h1>
          <p style={{ fontSize: 13, color: 'var(--text-low)', marginTop: 4 }}>
            Biome: <span style={{ color: 'var(--teal)' }}>{theme.glyph} {theme.label}</span> ·{' '}
            {unlockedCount} of {biomeRoster.length} species
          </p>
        </div>
      </div>

      {/* world selector — Aquarium is free, the others are Pro */}
      <WorldSelector activeWorld={settings.activeWorld} isPro={pro} />

      {/* biome selector — unlock new themes by filling the collection */}
      <ThemeSwitcher
        world={settings.activeWorld}
        activeThemeId={theme.id}
        total={total}
        isPro={pro}
      />

      {/* customise: world name + per-animal nicknames + tank labels */}
      <WorldCustomizer
        world={settings.activeWorld}
        initialName={worldState.name ?? ''}
        unlocked={unlockedList}
        initialNicknames={nicknames}
        initialShowInTank={showInTank}
      />

      {/* live tank + stats */}
      <div
        className="su-world-grid"
        style={{ display: 'grid', gridTemplateColumns: '1fr 300px', gap: 20 }}
      >
        <div
          style={{
            background: 'var(--bg-deep)',
            borderRadius: 20,
            overflow: 'hidden',
            border: '1px solid rgba(45,212,191,0.14)',
            boxShadow: '0 0 80px rgba(45,212,191,0.06)',
          }}
        >
          <AquariumWidget
            worldType={settings.activeWorld}
            themeId={theme.id}
            clarity={clarity}
            total={total}
            limit={visibleLimit}
            size="hero"
            nicknames={nicknames}
            showInTank={showInTank}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {/* collection */}
          <div
            style={{
              background: 'var(--bg-elevated)',
              borderRadius: 16,
              padding: 18,
              border: '1px solid rgba(45,212,191,0.1)',
            }}
          >
            <p
              style={{
                fontSize: 11,
                color: 'var(--text-low)',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 12,
              }}
            >
              Collection
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 14 }}>
              <div>
                <p
                  className="su-display"
                  style={{ fontSize: 26, fontWeight: 800, color: 'var(--teal)', lineHeight: 1 }}
                >
                  {unlockedCount}
                </p>
                <p style={{ fontSize: 11, color: 'var(--text-mid)', marginTop: 2 }}>unlocked</p>
              </div>
              <div>
                <p
                  className="su-display"
                  style={{ fontSize: 26, fontWeight: 800, color: 'var(--text-low)', lineHeight: 1 }}
                >
                  {toDiscover}
                </p>
                <p style={{ fontSize: 11, color: 'var(--text-mid)', marginTop: 2 }}>to discover</p>
              </div>
            </div>
            <div
              style={{
                background: 'rgba(255,255,255,0.06)',
                borderRadius: 9999,
                height: 4,
                overflow: 'hidden',
                marginBottom: 6,
              }}
            >
              <div
                style={{
                  height: '100%',
                  width: `${completePct}%`,
                  background: 'linear-gradient(to right,var(--teal),var(--teal-bright))',
                  borderRadius: 9999,
                }}
              />
            </div>
            <p style={{ fontSize: 11, color: 'var(--text-low)' }}>
              {completePct}% of the {theme.label} biome
            </p>
          </div>

          {/* next biome to unlock (gated by % of the previous biome) */}
          {upcomingTheme && (
            <div
              style={{
                background: 'rgba(45,212,191,0.05)',
                border: '1px solid rgba(45,212,191,0.16)',
                borderRadius: 14,
                padding: 14,
              }}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{upcomingTheme.theme.glyph}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 12, fontWeight: 700, color: 'var(--teal)', marginBottom: 4 }}>
                    Next biome: {upcomingTheme.theme.label}
                    {upcomingTheme.theme.proOnly ? ' · Pro' : ''}
                  </p>
                  <div
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: 9999,
                      height: 4,
                      overflow: 'hidden',
                      marginBottom: 5,
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${Math.min(100, (upcomingTheme.havePct / upcomingTheme.theme.unlockAtPct) * 100)}%`,
                        background: 'linear-gradient(to right,var(--teal),var(--teal-bright))',
                        borderRadius: 9999,
                      }}
                    />
                  </div>
                  <p style={{ fontSize: 11, color: 'var(--text-mid)' }}>
                    {upcomingTheme.havePct}% / {upcomingTheme.theme.unlockAtPct}% of this biome ·{' '}
                    <span style={{ color: 'var(--teal)', fontWeight: 600 }}>
                      {upcomingTheme.remainingPct}% to go
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* next unlock */}
          {next && (
            <div
              style={{
                background: 'rgba(255,200,97,0.05)',
                border: '1px solid rgba(255,200,97,0.16)',
                borderRadius: 14,
                padding: 14,
              }}
            >
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{world.glyph}</span>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--sun)', marginBottom: 4 }}>
                    {next.inhabitant.label} — {next.inhabitant.threshold} exercises
                  </p>
                  <div
                    style={{
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: 9999,
                      height: 4,
                      overflow: 'hidden',
                      marginBottom: 5,
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${Math.min(100, (total / next.inhabitant.threshold) * 100)}%`,
                        background: 'linear-gradient(to right,var(--sun),#FFD980)',
                        borderRadius: 9999,
                      }}
                    />
                  </div>
                  <p style={{ fontSize: 11, color: 'var(--text-mid)' }}>
                    {total} / {next.inhabitant.threshold} ·{' '}
                    <span style={{ color: 'var(--sun)', fontWeight: 600 }}>
                      {next.remaining} to go
                    </span>
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* water clarity */}
          <div
            style={{
              background: 'var(--bg-elevated)',
              borderRadius: 14,
              padding: 14,
              border: '1px solid rgba(255,255,255,0.05)',
            }}
          >
            <p
              style={{
                fontSize: 11,
                color: 'var(--text-low)',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                marginBottom: 9,
              }}
            >
              Water clarity
            </p>
            <div style={{ display: 'flex', gap: 4, marginBottom: 6 }}>
              {[0, 1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 5,
                    borderRadius: 3,
                    background: i < clarityBars ? 'var(--teal)' : 'rgba(45,212,191,0.22)',
                  }}
                />
              ))}
            </div>
            <p style={{ fontSize: 11, color: 'var(--teal)', fontWeight: 600 }}>
              {clarityWord(clarity)}
            </p>
          </div>
        </div>
      </div>

      {/* species grid — scoped to the active biome (base fish + this biome's exclusives) */}
      <div>
        <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-high)', marginBottom: 14 }}>
          {theme.glyph} {theme.label} — species
        </p>
        <div
          className="su-species-grid"
          style={{ display: 'grid', gridTemplateColumns: 'repeat(6,1fr)', gap: 12 }}
        >
          {biomeRoster.map((inh, idx) => {
            const unlocked = total >= inh.threshold;
            const proLocked = !pro && idx >= FREE_INHABITANT_LIMIT;
            const isNext = next?.inhabitant.id === inh.id;
            return (
              <SpeciesCard
                key={inh.id}
                worldType={settings.activeWorld}
                label={inh.label}
                nickname={nicknames[inh.id]}
                species={inh.species}
                tier={inh.tier}
                threshold={inh.threshold}
                themeId={theme.id}
                unlocked={unlocked && !proLocked}
                proLocked={proLocked}
                isNext={isNext}
                remaining={isNext ? next?.remaining ?? 0 : 0}
              />
            );
          })}
          <div
            className="su-span-all"
            style={{
              gridColumn: 'span 6',
              background: 'var(--bg-deep)',
              borderRadius: 12,
              padding: '14px 18px',
              border: '1px solid rgba(255,255,255,0.04)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
            }}
          >
            <p style={{ fontSize: 12, color: 'var(--text-low)' }}>
              {upcomingTheme
                ? `Complete ${upcomingTheme.theme.unlockAtPct}% of this biome to unlock the ${upcomingTheme.theme.label} biome ${world.glyph}`
                : `Every biome unlocked — you completed the whole ${world.label} ${world.glyph}`}
            </p>
            {!pro && (
              <Button variant="reward" href="/pricing" style={{ fontSize: 13, padding: '8px 18px' }}>
                Unlock full collection
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function SpeciesCard({
  worldType,
  label,
  nickname,
  species,
  tier,
  threshold,
  themeId,
  unlocked,
  proLocked,
  isNext,
  remaining,
}: {
  worldType: 'aquarium' | 'garden' | 'anthill' | 'hive';
  label: string;
  nickname?: string;
  species: string;
  tier: 'teal' | 'bright' | 'gold' | 'coral';
  threshold: number;
  themeId: string;
  unlocked: boolean;
  proLocked: boolean;
  isNext: boolean;
  remaining: number;
}) {
  const border = unlocked
    ? 'rgba(45,212,191,0.18)'
    : isNext
      ? 'rgba(255,200,97,0.24)'
      : 'rgba(255,255,255,0.04)';
  return (
    <div
      style={{
        background: unlocked ? 'var(--bg-elevated)' : 'var(--bg-deep)',
        borderRadius: 14,
        padding: '16px 12px',
        border: `1px solid ${border}`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 9,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          width: 50,
          height: 34,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          opacity: unlocked ? 1 : 0.3,
          filter: unlocked ? 'none' : 'grayscale(0.6)',
        }}
      >
        {unlocked || isNext ? (
          <InhabitantIcon
            worldType={worldType}
            species={species}
            tier={tier}
            themeId={themeId}
            size={48}
            reducedMotion
          />
        ) : (
          <LockIcon />
        )}
      </div>
      <div style={{ textAlign: 'center' }}>
        {/* custom nickname shown small, above the species name */}
        {unlocked && nickname && (
          <p
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: 'var(--teal)',
              marginBottom: 1,
              lineHeight: 1.1,
            }}
          >
            {nickname}
          </p>
        )}
        <p
          style={{
            fontSize: unlocked && nickname ? 9 : 11,
            fontWeight: unlocked && nickname ? 500 : 600,
            color: unlocked
              ? nickname
                ? 'var(--text-low)'
                : 'var(--text-high)'
              : 'var(--text-low)',
            marginBottom: 1,
          }}
        >
          {unlocked || isNext ? label : '?????'}
        </p>
        {proLocked ? (
          <p style={{ fontSize: 10, color: 'var(--sun)', fontWeight: 600 }}>🔒 Pro</p>
        ) : isNext ? (
          <p
            style={{
              fontSize: 10,
              color: 'var(--sun)',
              fontWeight: 600,
              animation: 'su-dotPulse 2s ease-in-out infinite',
            }}
          >
            {remaining} to go
          </p>
        ) : (
          <p style={{ fontSize: 10, color: unlocked ? 'var(--teal)' : 'var(--text-low)', fontWeight: 500 }}>
            {threshold} exercises
          </p>
        )}
      </div>
      {unlocked && (
        <div
          style={{
            position: 'absolute',
            top: 7,
            right: 7,
            width: 15,
            height: 15,
            borderRadius: '50%',
            background: 'rgba(45,212,191,0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <svg width="7" height="7" viewBox="0 0 7 7" fill="none">
            <path
              d="M1 3.5l2 2 3-3"
              stroke="var(--teal)"
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}

function LockIcon() {
  return (
    <svg width="12" height="14" viewBox="0 0 10 13" fill="none">
      <rect x="1" y="5.5" width="8" height="7" rx="1.5" stroke="#3D5A5A" strokeWidth="1.1" fill="none" />
      <path
        d="M3 5.5V3.5A2 2 0 0 1 7 3.5V5.5"
        stroke="#3D5A5A"
        strokeWidth="1.1"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

function clarityWord(c: number): string {
  if (c >= 0.8) return 'Excellent';
  if (c >= 0.55) return 'Good';
  if (c >= 0.3) return 'Fair';
  return 'Cloudy';
}
