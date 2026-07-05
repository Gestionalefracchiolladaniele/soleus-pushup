import { createClient } from '@/lib/supabase/server';
import { getStripe } from '@/lib/stripe';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Opens the Stripe Billing Portal so a Pro user can manage or cancel their
 * subscription, update the card, and download invoices. Legally required when
 * selling subscriptions (the user must be able to cancel without contacting us).
 *
 * We resolve the Stripe customer by the user's email (the same email Checkout
 * stamped on the customer) — this avoids storing a stripe_customer_id column.
 * Returns { url } to redirect to, or a graceful error the SettingsForm shows.
 */
export async function POST(request: NextRequest) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: 'Payments are not configured yet.' }, { status: 503 });
  }

  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  const email = user?.email;
  if (!email) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }

  // Find the Stripe customer created at checkout for this email.
  const customers = await stripe.customers.list({ email, limit: 1 });
  const customer = customers.data[0];
  if (!customer) {
    return NextResponse.json(
      { error: 'No subscription found for this account.' },
      { status: 404 },
    );
  }

  const session = await stripe.billingPortal.sessions.create({
    customer: customer.id,
    return_url: `${request.nextUrl.origin}/settings`,
  });

  return NextResponse.json({ url: session.url });
}
