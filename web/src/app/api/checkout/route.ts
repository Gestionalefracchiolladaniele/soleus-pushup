import { createClient } from '@/lib/supabase/server';
import { getStripe, resolvePriceId } from '@/lib/stripe';
import { getPlan, type PlanId } from '@soleup/shared';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Creates a Stripe Checkout Session for the chosen plan.
 * The weekly plan carries a 3-day trial. On success/cancel Stripe redirects
 * back to /checkout/success | /checkout/cancel.
 */
export async function POST(request: NextRequest) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: 'Payments are not configured yet.' }, { status: 503 });
  }

  const { planId } = (await request.json()) as { planId: PlanId };
  const plan = getPlan(planId);
  const priceId = resolvePriceId(planId);
  if (!plan || !priceId) {
    return NextResponse.json({ error: 'Unknown or unconfigured plan.' }, { status: 400 });
  }

  const origin = request.nextUrl.origin;

  // attach the user (if any) so the webhook can match the row
  let userId: string | undefined;
  let email: string | undefined;
  const supabase = await createClient();
  if (supabase) {
    const {
      data: { user },
    } = await supabase.auth.getUser();
    userId = user?.id;
    email = user?.email ?? undefined;
  }

  const mode = planId === 'lifetime' ? 'payment' : 'subscription';

  // For subscriptions, stamp the userId on the SUBSCRIPTION metadata too — not
  // just the session — so later `customer.subscription.updated/deleted` webhook
  // events (renewals, cancellations, trial expiry) can still find the user.
  // Without this, a cancelled subscription never downgrades the account.
  const subscriptionData =
    mode === 'subscription'
      ? {
          metadata: { planId, ...(userId ? { userId } : {}) },
          ...(plan.trialDays ? { trial_period_days: plan.trialDays } : {}),
        }
      : undefined;

  const session = await stripe.checkout.sessions.create({
    mode,
    line_items: [{ price: priceId, quantity: 1 }],
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/checkout/cancel`,
    customer_email: email,
    client_reference_id: userId,
    metadata: { planId, ...(userId ? { userId } : {}) },
    ...(subscriptionData ? { subscription_data: subscriptionData } : {}),
  });

  return NextResponse.json({ url: session.url });
}
