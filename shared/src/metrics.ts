import type { Session } from './types';

/**
 * Derived metrics for stats & the dashboard hero.
 * Hero = energy + "sitting broken up" with a time comparison.
 * ⚠️ Illustrative, never medical (sittingBrokenUpMinutes is capped).
 */

const DAY_MS = 24 * 60 * 60 * 1000;

/** Only sessions where the guided timer ran to the end. */
export function completedSessions(sessions: Session[]): Session[] {
  return sessions.filter((s) => s.completed);
}

export function totalCompleted(sessions: Session[]): number {
  return completedSessions(sessions).length;
}

export function sessionsInRange(sessions: Session[], from: Date, to: Date): Session[] {
  const f = from.getTime();
  const t = to.getTime();
  return sessions.filter((s) => {
    const ts = new Date(s.createdAt).getTime();
    return ts >= f && ts <= t;
  });
}

export function sessionsToday(sessions: Session[], now = new Date()): Session[] {
  const start = startOfDay(now);
  return sessionsInRange(sessions, start, now);
}

/**
 * A "sitting block" — the stretch of UNINTERRUPTED sitting that one break keeps
 * from forming. We credit each break with a fixed block (NOT the reminder
 * interval): the metric means "continuous sitting prevented", and research frames
 * sedentary harm around ~30-60 min uninterrupted stretches, so a fixed ~45-min
 * block is both honest and stable. Using the reminder interval instead made the
 * number swing with cadence and read as "one exercise = N minutes of activity"
 * (it isn't — a session is ~60s). Fixed block fixes both.
 */
export const SITTING_BLOCK_MINUTES = 45;

/**
 * Illustrative "continuous sitting prevented" minutes = breaks × one sitting
 * block. NOT minutes of activity (a session is ~60s) and NOT medical — it's the
 * amount of non-stop sitting each break interrupted. The 2nd arg is kept for
 * back-compat but ignored; the block is fixed (SITTING_BLOCK_MINUTES).
 */
export function sittingBrokenUpMinutes(count: number, _intervalMinutes?: number): number {
  return Math.max(0, count) * SITTING_BLOCK_MINUTES;
}

/** Share of attempts that were completed (vs skipped). 0-1. */
export function completionRate(sessions: Session[]): number {
  if (sessions.length === 0) return 0;
  return completedSessions(sessions).length / sessions.length;
}

/**
 * Water clarity (0-1) from recent sessions, with the pro-positive asymmetry from
 * D5: a completed exercise cleans MORE than a skip dirties. Instead of counting
 * each session equally, a completion carries weight 60 and a skip weight 40 — so
 * an even mix of done/skipped lands at 0.60 clarity, not 0.50. Encourages without
 * guilt-tripping. With no sessions yet, returns a gentle default (0.6).
 */
const DONE_WEIGHT = 60;
const SKIP_WEIGHT = 40;
export function clarityFromSessions(sessions: Session[]): number {
  if (sessions.length === 0) return 0.6;
  const done = completedSessions(sessions).length;
  const skipped = sessions.length - done;
  const num = DONE_WEIGHT * done;
  const den = DONE_WEIGHT * done + SKIP_WEIGHT * skipped;
  return den === 0 ? 0.6 : num / den;
}

/** Percent change current vs previous period. Returns null if previous is 0. */
export function periodChangePct(current: number, previous: number): number | null {
  if (previous === 0) return current === 0 ? 0 : null;
  return Math.round(((current - previous) / previous) * 100);
}

// ── date helpers ──────────────────────────────────────────────────────────
export function startOfDay(d = new Date()): Date {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}

/** Monday-based start of week. */
export function startOfWeek(d = new Date()): Date {
  const x = startOfDay(d);
  const day = (x.getDay() + 6) % 7; // 0 = Monday
  x.setDate(x.getDate() - day);
  return x;
}

export function startOfMonth(d = new Date()): Date {
  const x = startOfDay(d);
  x.setDate(1);
  return x;
}

export function daysAgo(n: number, from = new Date()): Date {
  return new Date(from.getTime() - n * DAY_MS);
}

/** Completed sessions/day for the last `days` days (oldest → newest). */
export function dailyCompleted(sessions: Session[], days: number, now = new Date()): number[] {
  const out: number[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const dayStart = startOfDay(daysAgo(i, now));
    const dayEnd = new Date(dayStart.getTime() + DAY_MS - 1);
    out.push(completedSessions(sessionsInRange(sessions, dayStart, dayEnd)).length);
  }
  return out;
}
