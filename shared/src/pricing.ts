import type { UserProfile } from './types';

/**
 * Pricing & gating (CLAUDE.md §Pricing). Generous-enough free + Pro.
 * Stripe price ids resolve server-side via stripePriceEnv.
 */

export type PlanId = 'weekly' | 'annual' | 'lifetime';

export interface Plan {
  id: PlanId;
  name: string;
  /** display price in EUR */
  price: string;
  /** billing cadence label */
  cadence: string;
  /** trial days (only the weekly has one) */
  trialDays?: number;
  /** highlighted "best value" card */
  highlight?: boolean;
  blurb: string;
  /** env var holding the Stripe price id */
  stripePriceEnv: string;
}

export const PLANS: Plan[] = [
  {
    id: 'weekly',
    name: 'Weekly',
    price: '€2.99',
    cadence: 'per week',
    trialDays: 3,
    blurb: 'Try Pro with a 3-day free trial. Cancel anytime.',
    stripePriceEnv: 'STRIPE_PRICE_WEEKLY',
  },
  {
    id: 'annual',
    name: 'Annual',
    price: '€29.99',
    cadence: 'per year',
    highlight: true,
    blurb: 'Best value — everything, all year.',
    stripePriceEnv: 'STRIPE_PRICE_ANNUAL',
  },
  {
    id: 'lifetime',
    name: 'Lifetime',
    price: '€49.99',
    cadence: 'one-time',
    blurb: 'Pay once, keep it forever.',
    stripePriceEnv: 'STRIPE_PRICE_LIFETIME',
  },
];

export function getPlan(id: PlanId): Plan | undefined {
  return PLANS.find((p) => p.id === id);
}

/** Free vs Pro comparison (CLAUDE.md §Pricing / D14). */
export interface FeatureRow {
  label: string;
  free: string | boolean;
  pro: string | boolean;
}

export const FEATURE_MATRIX: FeatureRow[] = [
  { label: 'Reminders & guided timer', free: true, pro: true },
  { label: 'Customizable interval & hours', free: false, pro: true },
  { label: 'Smart timing (breaks when you’ve really been sitting)', free: false, pro: true },
  { label: 'Today’s dashboard', free: true, pro: true },
  { label: 'Stats history', free: 'Last 7 days', pro: 'Week · Month · Year + comparisons' },
  { label: 'Aquarium inhabitants', free: 'First 3 fish', pro: 'Full collection (24+)' },
  { label: 'Aquarium themes & slots', free: false, pro: true },
  { label: 'Data export', free: false, pro: true },
];

/**
 * Single source of truth for Pro access:
 * status 'pro' AND (no expiry = lifetime OR expiry in the future).
 */
export function isPro(
  profile: Pick<UserProfile, 'subscriptionStatus' | 'premiumExpiresAt'> | null,
): boolean {
  if (!profile || profile.subscriptionStatus !== 'pro') return false;
  if (profile.premiumExpiresAt === null) return true; // lifetime
  return new Date(profile.premiumExpiresAt).getTime() > Date.now();
}
