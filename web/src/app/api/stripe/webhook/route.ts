import { createClient } from '@supabase/supabase-js';
import { getStripe } from '@/lib/stripe';
import { NextResponse, type NextRequest } from 'next/server';
import type Stripe from 'stripe';

/**
 * Stripe webhook = the single source of truth for Pro.
 * Verifies the signature, then writes subscription_status + premium_expires_at
 * to Supabase using the service-role key (bypasses RLS for this trusted write).
 */
export async function POST(request: NextRequest) {
  const stripe = getStripe();
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!stripe || !secret) {
    return NextResponse.json({ error: 'Webhook not configured.' }, { status: 503 });
  }

  const sig = request.headers.get('stripe-signature');
  const body = await request.text();
  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig ?? '', secret);
  } catch (err) {
    return NextResponse.json(
      { error: `Invalid signature: ${(err as Error).message}` },
      { status: 400 },
    );
  }

  const admin = adminClient();
  if (!admin) return NextResponse.json({ received: true, note: 'no supabase admin' });

  switch (event.type) {
    case 'checkout.session.completed': {
      const session = event.data.object as Stripe.Checkout.Session;
      const userId = session.client_reference_id ?? session.metadata?.userId;
      const isLifetime = session.mode === 'payment';
      let expiresAt: string | null = null;
      if (!isLifetime && session.subscription) {
        const sub = await stripe.subscriptions.retrieve(session.subscription as string);
        expiresAt = new Date(sub.current_period_end * 1000).toISOString();
      }
      if (userId) await setPro(admin, userId, 'pro', expiresAt);
      break;
    }
    case 'customer.subscription.updated':
    case 'customer.subscription.deleted': {
      const sub = event.data.object as Stripe.Subscription;
      const userId = sub.metadata?.userId;
      if (userId) {
        const active = sub.status === 'active' || sub.status === 'trialing';
        await setPro(
          admin,
          userId,
          active ? 'pro' : 'free',
          active ? new Date(sub.current_period_end * 1000).toISOString() : null,
        );
      }
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}

function adminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, { auth: { persistSession: false } });
}

type AdminClient = NonNullable<ReturnType<typeof adminClient>>;

async function setPro(
  admin: AdminClient,
  userId: string,
  status: 'pro' | 'free',
  expiresAt: string | null,
) {
  await admin
    .from('users')
    .update({ subscription_status: status, premium_expires_at: expiresAt })
    .eq('id', userId);
}

export const config = { api: { bodyParser: false } };
