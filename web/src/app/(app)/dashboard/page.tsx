import { AquariumWidget } from '@/components/AquariumWidget';
import { Button } from '@/components/ui';
import { getAppData } from '@/lib/appData';
import { isPro } from '@/lib/pro';
import {
  clarityFromSessions,
  daysAgo,
  FREE_INHABITANT_LIMIT,
  getTheme,
  getWorld,
  nextUnlock,
  sessionsInRange,
  sessionsToday,
  sittingBrokenUpMinutes,
  startOfWeek,
  themeInhabitants,
  themeRoster,
} from '@soleup/shared';

export default async function DashboardPage() {
  const { profile, sessions, settings, worldState, totalCompleted } = await getAppData();
  const pro = isPro(profile);

  const today = sessionsToday(sessions);
  const todayDone = today.filter((s) => s.completed).length;
  const total = totalCompleted;
  const brokenUpMin = sittingBrokenUpMinutes(todayDone, settings.intervalMinutes);
  const brokenUpLabel = formatHours(brokenUpMin);

  const world = getWorld(settings.activeWorld);
  // scope the dashboard tank + next-unlock to the user's active biome
  const theme = getTheme(world, worldState.activeTheme);
  const biomeWorld = { ...world, inhabitants: themeRoster(world, theme.id) };
  const unlocked = themeInhabitants(world, theme.id, total);
  const visibleCount = pro ? unlocked.length : Math.min(FREE_INHABITANT_LIMIT, unlocked.length);
  const next = nextUnlock(biomeWorld, total);

  // estimated daily target from work window / interval
  const dailyTarget = estimateDailyTarget(settings.workStart, settings.workEnd, settings.intervalMinutes);

  // water clarity from recent consistency (60/40 pro-positive weighting), same
  // formula as the World page so the tank looks identical across the app
  const now = new Date();
  const clarity = clarityFromSessions(sessionsInRange(sessions, daysAgo(14, now), now));

  // this week vs last week
  const weekStart = startOfWeek(now);
  const lastWeekStart = new Date(weekStart);
  lastWeekStart.setDate(lastWeekStart.getDate() - 7);
  const thisWeek = sessionsInRange(sessions, weekStart, now).filter((s) => s.completed).length;
  const lastWeek = sessionsInRange(sessions, lastWeekStart, weekStart).filter(
    (s) => s.completed,
  ).length;
  const weekChange = lastWeek > 0 ? Math.round(((thisWeek - lastWeek) / lastWeek) * 100) : null;

  const weekly = weekdayCounts(sessions, weekStart);

  if (sessions.length === 0) return <EmptyState />;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* ── HERO METRIC ── */}
      <div
        style={{
          background: 'linear-gradient(135deg,#0E2A2E 0%,#0C2230 100%)',
          borderRadius: 20,
          padding: '28px 32px',
          border: '1px solid rgba(255,138,91,0.1)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/soleup-icon.png"
          alt=""
          aria-hidden
          width={120}
          height={120}
          style={{
            position: 'absolute',
            right: 24,
            top: '50%',
            transform: 'translateY(-50%)',
            opacity: 0.06,
            objectFit: 'contain',
            pointerEvents: 'none',
          }}
        />
        <p
          style={{
            fontSize: 11,
            fontWeight: 600,
            color: 'var(--sun)',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            marginBottom: 10,
          }}
        >
          Today&apos;s impact
        </p>
        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 16,
            flexWrap: 'wrap',
            marginBottom: 12,
          }}
        >
          <div>
            <span
              className="su-display"
              style={{ fontSize: 48, fontWeight: 800, color: 'var(--text-high)', lineHeight: 1 }}
            >
              {todayDone}
            </span>
            <span style={{ fontSize: 16, color: 'var(--text-mid)', marginLeft: 6, fontWeight: 500 }}>
              {todayDone === 1 ? 'pause' : 'pauses'}
            </span>
          </div>
          <div style={{ width: 1, height: 40, background: 'rgba(255,255,255,0.08)' }} />
          <div>
            <span
              className="su-display"
              style={{ fontSize: 48, fontWeight: 800, color: 'var(--brand)', lineHeight: 1 }}
            >
              {brokenUpLabel}
            </span>
            <span style={{ fontSize: 16, color: 'var(--text-mid)', marginLeft: 6, fontWeight: 500 }}>
              of non-stop sitting prevented
            </span>
          </div>
        </div>
        <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.55 }}>
          More energy this afternoon? That&apos;s the soleus working.{' '}
          {dailyTarget > todayDone && (
            <span style={{ color: 'var(--sun)', fontWeight: 600 }}>
              {dailyTarget - todayDone} more sessions today.
            </span>
          )}
        </p>
      </div>

      {/* ── STAT CARDS ── */}
      <div
        className="su-stack-md"
        style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}
      >
        <StatCard
          label="Sessions today"
          value={todayDone}
          suffix={`/${dailyTarget}`}
          sub="sessions done"
        />
        <StatCard
          label="Sitting interrupted"
          value={brokenUpLabel}
          color="var(--brand)"
          sub="kept from becoming one long sit"
        />
        <StatCard
          label="This week"
          value={thisWeek}
          suffix=" sessions"
          sub={
            weekChange != null ? (
              <span style={{ color: 'var(--brand)' }}>
                {weekChange >= 0 ? '↑' : '↓'} {Math.abs(weekChange)}% from last week
              </span>
            ) : (
              'first week — keep going'
            )
          }
        />
        <StatCard
          label="Next unlock"
          value={next ? next.remaining : '—'}
          suffix={next ? ' to go' : ''}
          color="var(--sun)"
          border="rgba(255,200,97,0.1)"
          sub={next ? `${total} / ${next.inhabitant.threshold} exercises` : 'all unlocked!'}
        />
      </div>

      {/* ── MINI-TANK + WEEKLY ── */}
      <div
        className="su-world-grid"
        style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 20 }}
      >
        {/* aquarium preview */}
        <div
          style={{
            background: 'var(--bg-deep)',
            borderRadius: 18,
            overflow: 'hidden',
            border: '1px solid rgba(45,212,191,0.1)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '16px 20px',
              borderBottom: '1px solid rgba(255,255,255,0.04)',
            }}
          >
            <div>
              <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-high)' }}>
                {worldState.name ?? 'Aquarium'} preview
              </p>
              <p style={{ fontSize: 11, color: 'var(--text-low)', marginTop: 1 }}>
                Water clarity: {clarityWord(clarity)} ·{' '}
                <span style={{ color: 'var(--teal)' }}>{visibleCount} fish</span>
              </p>
            </div>
            <a
              href="/world"
              style={{
                fontSize: 11,
                fontWeight: 600,
                color: 'var(--brand)',
                background: 'rgba(255,138,91,0.08)',
                border: '1px solid rgba(255,138,91,0.2)',
                borderRadius: 9999,
                padding: '5px 12px',
                textDecoration: 'none',
              }}
            >
              Open World →
            </a>
          </div>
          <AquariumWidget
            worldType={settings.activeWorld}
            themeId={worldState.activeTheme}
            clarity={clarity}
            total={total}
            limit={visibleCount}
            size="popup"
          />
        </div>

        {/* weekly + next unlock */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div
            style={{
              background: 'var(--bg-elevated)',
              borderRadius: 14,
              padding: 18,
              border: '1px solid rgba(255,255,255,0.05)',
              flex: 1,
            }}
          >
            <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-high)', marginBottom: 14 }}>
              This week
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {weekly.map((d) => (
                <div key={d.label} style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span
                    style={{
                      fontSize: 11,
                      color: d.isToday ? 'var(--brand)' : 'var(--text-low)',
                      fontWeight: d.isToday ? 600 : 500,
                      width: 26,
                      flexShrink: 0,
                    }}
                  >
                    {d.label}
                  </span>
                  <div
                    style={{
                      flex: 1,
                      height: 5,
                      background: 'rgba(255,255,255,0.06)',
                      borderRadius: 4,
                      overflow: 'hidden',
                    }}
                  >
                    <div
                      style={{
                        height: '100%',
                        width: `${d.pct}%`,
                        background: d.isToday ? 'rgba(255,138,91,0.4)' : 'var(--brand)',
                        borderRadius: 4,
                      }}
                    />
                  </div>
                  <span
                    style={{
                      fontSize: 11,
                      color: d.count ? 'var(--text-mid)' : 'var(--text-low)',
                      width: 18,
                      textAlign: 'right',
                      flexShrink: 0,
                    }}
                  >
                    {d.future ? '—' : d.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {next && (
            <div
              style={{
                background: 'rgba(255,200,97,0.05)',
                border: '1px solid rgba(255,200,97,0.16)',
                borderRadius: 14,
                padding: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ fontSize: 22, flexShrink: 0 }}>🐠</span>
                <div>
                  <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--sun)' }}>
                    {next.inhabitant.label}
                  </p>
                  <p style={{ fontSize: 11, color: 'var(--text-low)' }}>
                    Unlocks at {next.inhabitant.threshold} exercises
                  </p>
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
                    width: `${Math.min(100, (total / next.inhabitant.threshold) * 100)}%`,
                    background: 'linear-gradient(to right,var(--sun),#FFD980)',
                    borderRadius: 9999,
                  }}
                />
              </div>
              <p style={{ fontSize: 11, color: 'var(--text-mid)' }}>
                {total} / {next.inhabitant.threshold} exercises ·{' '}
                <span style={{ color: 'var(--sun)', fontWeight: 600 }}>{next.remaining} to go</span>
              </p>
            </div>
          )}

          {!pro &&
            (unlocked.length > visibleCount ? (
              // Contextual nudge: they've EARNED fish they can't see yet — the
              // most honest moment to convert (paywall after the value).
              <div
                style={{
                  background: 'rgba(255,200,97,0.06)',
                  border: '1px solid rgba(255,200,97,0.2)',
                  borderRadius: 14,
                  padding: 16,
                }}
              >
                <p style={{ fontSize: 13, color: 'var(--text-high)', fontWeight: 600 }}>
                  {unlocked.length - visibleCount} more fish waiting
                </p>
                <p style={{ fontSize: 12, color: 'var(--text-mid)', margin: '4px 0 12px' }}>
                  You&apos;ve earned them — Pro shows your full collection.
                </p>
                <Button variant="reward" href="/pricing" style={{ width: '100%' }}>
                  Unlock with Pro
                </Button>
              </div>
            ) : (
              <Button variant="reward" href="/pricing" style={{ width: '100%' }}>
                Upgrade to Pro
              </Button>
            ))}
        </div>
      </div>
    </div>
  );
}

function StatCard({
  label,
  value,
  suffix,
  sub,
  color = 'var(--text-high)',
  border = 'rgba(255,255,255,0.05)',
}: {
  label: string;
  value: React.ReactNode;
  suffix?: string;
  sub: React.ReactNode;
  color?: string;
  border?: string;
}) {
  return (
    <div
      style={{
        background: 'var(--bg-elevated)',
        borderRadius: 16,
        padding: 18,
        border: `1px solid ${border}`,
      }}
    >
      <p
        style={{
          fontSize: 11,
          color: 'var(--text-low)',
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.08em',
          marginBottom: 8,
        }}
      >
        {label}
      </p>
      <p
        className="su-display"
        style={{ fontSize: 30, fontWeight: 800, color, lineHeight: 1, marginBottom: 3 }}
      >
        {value}
        {suffix && (
          <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-mid)', marginLeft: 3 }}>
            {suffix}
          </span>
        )}
      </p>
      <p style={{ fontSize: 12, color: 'var(--text-mid)' }}>{sub}</p>
    </div>
  );
}

function EmptyState() {
  return (
    <div style={{ maxWidth: 520, margin: '8vh auto 0', textAlign: 'center' }}>
      <div style={{ fontSize: 48 }}>🐠</div>
      <h1
        className="su-display"
        style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-high)', margin: '12px 0 8px' }}
      >
        No exercises yet
      </h1>
      <p style={{ fontSize: 15, color: 'var(--text-mid)', lineHeight: 1.7, marginBottom: 24 }}>
        SoleUp sessions happen in the browser extension — it reminds you and guides the 60-second
        heel raise. Install it to start filling your aquarium.
      </p>
      <Button variant="reward" href="/extension">
        Install the extension
      </Button>
    </div>
  );
}

// ── helpers ──────────────────────────────────────────────────────────────────
function formatHours(min: number): string {
  if (min < 60) return `${min}m`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `~${h}h${String(m).padStart(2, '0')}` : `~${h}h`;
}
function clarityWord(c: number): string {
  if (c >= 0.8) return 'Excellent';
  if (c >= 0.55) return 'Good';
  if (c >= 0.3) return 'Fair';
  return 'Cloudy';
}
function estimateDailyTarget(start: string, end: string, interval: number): number {
  const [sh = 9, sm = 0] = start.split(':').map(Number);
  const [eh = 18, em = 0] = end.split(':').map(Number);
  const mins = eh * 60 + em - (sh * 60 + sm);
  return Math.max(1, Math.round(mins / Math.max(15, interval)));
}
function weekdayCounts(
  sessions: { createdAt: string; completed: boolean }[],
  weekStart: Date,
): { label: string; count: number; pct: number; isToday: boolean; future: boolean }[] {
  const labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const counts = new Array(7).fill(0);
  const todayIdx = (new Date().getDay() + 6) % 7;
  for (const s of sessions) {
    if (!s.completed) continue;
    const d = new Date(s.createdAt);
    const diff = Math.floor((d.getTime() - weekStart.getTime()) / 86400000);
    if (diff >= 0 && diff < 7) counts[diff] += 1;
  }
  const max = Math.max(1, ...counts);
  return labels.map((label, i) => ({
    label,
    count: counts[i],
    pct: (counts[i] / max) * 100,
    isToday: i === todayIdx,
    future: i > todayIdx,
  }));
}
