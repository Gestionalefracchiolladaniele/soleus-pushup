import Stripe from 'stripe';
import { getPlan, type PlanId } from '@soleup/shared';

/** Lazily constructed Stripe client (null when no secret key). */
export function getStripe(): Stripe | null {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return null;
  return new Stripe(key, { apiVersion: '2025-02-24.acacia' });
}

/** Resolve the Stripe price id for a plan from env (server-side only). */
export function resolvePriceId(planId: PlanId): string | null {
  const plan = getPlan(planId);
  if (!plan) return null;
  return process.env[plan.stripePriceEnv] ?? null;
}

export const isStripeConfigured = !!process.env.STRIPE_SECRET_KEY;
