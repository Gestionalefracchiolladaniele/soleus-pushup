import type { Session, UserProfile } from '@soleup/shared';

/**
 * Illustrative demo data for guest/preview when there's no signed-in user.
 * These are SAMPLE sessions to show what the app looks like — NOT fake reviews
 * or invented results (CLAUDE.md principio-faro #2).
 */
export function demoSessions(now = new Date()): Session[] {
  const out: Session[] = [];
  const days = 21;
  let id = 0;
  for (let d = days; d >= 0; d--) {
    const date = new Date(now.getTime() - d * 24 * 60 * 60 * 1000);
    // weekdays busier than weekends; ~3-7 sessions, ~85% completed
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const count = isWeekend ? rnd(0, 2, d) : rnd(3, 7, d);
    for (let i = 0; i < count; i++) {
      const ts = new Date(date);
      ts.setHours(9 + i * 1.3, (i * 17) % 60, 0, 0);
      out.push({
        id: `demo-${id++}`,
        userId: null,
        durationSec: 60,
        completed: rnd(0, 100, d * 7 + i) > 15,
        world: 'aquarium',
        createdAt: ts.toISOString(),
      });
    }
  }
  return out;
}

export const demoProfile: UserProfile = {
  id: 'demo',
  email: 'you@example.com',
  name: 'You',
  subscriptionStatus: 'free',
  premiumExpiresAt: null,
  disclaimerAccepted: true,
  createdAt: new Date().toISOString(),
};

/** deterministic pseudo-random so renders are stable */
function rnd(min: number, max: number, seed: number): number {
  const x = Math.sin(seed * 99.13) * 10000;
  const f = x - Math.floor(x);
  return Math.floor(min + f * (max - min + 1));
}
