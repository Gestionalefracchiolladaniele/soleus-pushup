'use client';

import { Card, Eyebrow, ProBadge, StatNumber } from '@/components/ui';
import {
  completionRate,
  dailyCompleted,
  periodChangePct,
  sessionsInRange,
  sittingBrokenUpMinutes,
  startOfMonth,
  startOfWeek,
  daysAgo,
  type Session,
} from '@soleup/shared';
import { useState } from 'react';

type Range = 'week' | 'month' | 'year';

/**
 * Stats. Free = last 7 days only; month/year + comparisons are Pro.
 * "What you gained" cards are human, never medical numbers.
 */
export function StatsView({
  sessions,
  isPro,
  intervalMinutes,
}: {
  sessions: Session[];
  isPro: boolean;
  intervalMinutes: number;
}) {
  const [range, setRange] = useState<Range>('week');
  const locked = !isPro && range !== 'week';

  const now = new Date();
  const { from, prevFrom, prevTo, days, label } = rangeBounds(range, now);
  const cur = sessionsInRange(sessions, from, now);
  const prev = sessionsInRange(sessions, prevFrom, prevTo);

  const curDone = cur.filter((s) => s.completed).length;
  const prevDone = prev.filter((s) => s.completed).length;
  const change = periodChangePct(curDone, prevDone);
  const rate = Math.round(completionRate(cur) * 100);
  const brokenUp = sittingBrokenUpMinutes(curDone, intervalMinutes);
  const brokenUpHours = (brokenUp / 60).toFixed(1);
  const series = dailyCompleted(sessions, days, now);

  return (
    <div style={{ display: 'grid', gap: 24 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <h1
          className="su-display"
          style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-high)' }}
        >
          Your stats
        </h1>
        <div
          style={{
            display: 'inline-flex',
            background: 'var(--bg-elevated)',
            borderRadius: 'var(--radius-full)',
            padding: 4,
            border: '1px solid var(--border)',
          }}
        >
          {(['week', 'month', 'year'] as Range[]).map((r) => (
            <button
              key={r}
              onClick={() => setRange(r)}
              style={{
                border: 'none',
                cursor: 'pointer',
                borderRadius: 'var(--radius-full)',
                padding: '8px 18px',
                fontSize: 14,
                fontWeight: 600,
                textTransform: 'capitalize',
                background: range === r ? 'var(--brand)' : 'transparent',
                color: range === r ? 'var(--bg-deep)' : 'var(--text-mid)',
                display: 'flex',
                gap: 6,
                alignItems: 'center',
              }}
            >
              {r}
              {!isPro && r !== 'week' && <span style={{ fontSize: 10 }}>🔒</span>}
            </button>
          ))}
        </div>
      </div>

      {locked ? (
        <Card
          style={{ textAlign: 'center', padding: 48, border: '1px solid rgba(255,200,97,0.2)' }}
        >
          <ProBadge />
          <h2
            className="su-display"
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: 'var(--text-high)',
              margin: '14px 0 8px',
            }}
          >
            {range === 'month' ? 'Monthly' : 'Yearly'} stats are a Pro feature
          </h2>
          <p
            style={{ fontSize: 15, color: 'var(--text-mid)', maxWidth: 420, margin: '0 auto 20px' }}
          >
            See your full history and compare against previous periods — the thing that keeps the
            habit going.
          </p>
          <a
            href="/pricing"
            style={{
              display: 'inline-block',
              background: 'var(--coral)',
              color: 'var(--bg-deep)',
              fontWeight: 700,
              padding: '12px 26px',
              borderRadius: 9999,
              textDecoration: 'none',
            }}
          >
            Upgrade to Pro
          </a>
        </Card>
      ) : (
        <>
          {/* "what you gained" hero */}
          <Card
            style={{
              background:
                'radial-gradient(ellipse at 15% 0%, rgba(255,138,91,0.08), var(--bg-elevated) 60%)',
            }}
          >
            <Eyebrow>{label}</Eyebrow>
            <p
              className="su-display"
              style={{
                fontSize: 32,
                fontWeight: 800,
                color: 'var(--text-high)',
                lineHeight: 1.25,
                maxWidth: 680,
              }}
            >
              You kept <span style={{ color: 'var(--coral)' }}>{brokenUpHours}h of sitting</span>{' '}
              from piling up non-stop
              {change !== null && isPro && (
                <span
                  style={{
                    color: change >= 0 ? 'var(--positive)' : 'var(--neutral-down)',
                    fontSize: '0.6em',
                    fontWeight: 700,
                  }}
                >
                  {' '}
                  — {change >= 0 ? '+' : ''}
                  {change}% vs last {range}
                </span>
              )}
              .
            </p>
          </Card>

          <div
            className="su-stack-md"
            style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24 }}
          >
            <Card>
              <StatNumber value={curDone} label={`exercises completed this ${range}`} />
            </Card>
            <Card>
              <StatNumber value={`${rate}%`} label="completion rate (vs skips)" />
            </Card>
            <Card>
              <StatNumber
                value={change === null ? '—' : `${change >= 0 ? '+' : ''}${change}%`}
                label={isPro ? `vs last ${range}` : 'comparison (Pro)'}
              />
            </Card>
          </div>

          {/* simple bar chart */}
          <Card>
            <h2
              style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-high)', marginBottom: 18 }}
            >
              Completed exercises
            </h2>
            <BarChart series={series} range={range} now={now} />
          </Card>
        </>
      )}
    </div>
  );
}

/**
 * Build an x-axis label for each bar. The series runs oldest → newest (today is
 * the last bar, see dailyCompleted). Week = weekday initials (Mon…Sun); month =
 * a sparse day-of-month every few bars; year = month initials, sparse.
 */
function axisLabels(range: Range, count: number, now: Date): (string | null)[] {
  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MO = ['J', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
  return Array.from({ length: count }, (_, i) => {
    const d = new Date(now);
    d.setDate(d.getDate() - (count - 1 - i)); // oldest first, today last
    if (range === 'week') return WD[d.getDay()] ?? null;
    if (range === 'month') return i % 5 === 0 || i === count - 1 ? String(d.getDate()) : null;
    // year (≈52 weekly buckets): show a month initial roughly every ~4 bars
    return i % 4 === 0 ? (MO[d.getMonth()] ?? null) : null;
  });
}

function BarChart({ series, range, now }: { series: number[]; range: Range; now: Date }) {
  const max = Math.max(1, ...series);
  const labels = axisLabels(range, series.length, now);
  const todayIdx = series.length - 1;
  const gap = series.length > 31 ? 2 : 8;
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap, height: 160 }}>
        {series.map((v, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'flex-end',
              height: '100%',
            }}
          >
            {/* value sits above the bar so an empty week still reads as data */}
            {v > 0 && (
              <span style={{ fontSize: 11, color: 'var(--text-mid)', marginBottom: 4 }}>{v}</span>
            )}
            <div
              title={`${v}`}
              style={{
                width: '100%',
                maxWidth: 28,
                height: `${(v / max) * 100}%`,
                minHeight: v > 0 ? 4 : 3,
                background:
                  v > 0
                    ? 'linear-gradient(180deg,var(--brand-bright),var(--brand-deep))'
                    : 'var(--border)',
                borderRadius: 6,
                transition: 'height .3s ease',
              }}
            />
          </div>
        ))}
      </div>
      {/* x-axis labels, aligned 1:1 with the bars */}
      <div style={{ display: 'flex', gap, marginTop: 8 }}>
        {labels.map((lbl, i) => (
          <div
            key={i}
            style={{
              flex: 1,
              textAlign: 'center',
              fontSize: 11,
              fontWeight: i === todayIdx ? 700 : 500,
              color: i === todayIdx ? 'var(--brand-bright)' : 'var(--text-low)',
              whiteSpace: 'nowrap',
            }}
          >
            {lbl ?? ' '}
          </div>
        ))}
      </div>
    </div>
  );
}

function rangeBounds(range: Range, now: Date) {
  if (range === 'week') {
    const from = startOfWeek(now);
    const prevTo = new Date(from.getTime() - 1);
    const prevFrom = startOfWeek(prevTo);
    return { from, prevFrom, prevTo, days: 7, label: 'This week' };
  }
  if (range === 'month') {
    const from = startOfMonth(now);
    const prevTo = new Date(from.getTime() - 1);
    const prevFrom = startOfMonth(prevTo);
    return { from, prevFrom, prevTo, days: 30, label: 'This month' };
  }
  const from = daysAgo(365, now);
  const prevTo = new Date(from.getTime() - 1);
  const prevFrom = daysAgo(365, prevTo);
  return { from, prevFrom, prevTo, days: 52, label: 'This year' };
}
