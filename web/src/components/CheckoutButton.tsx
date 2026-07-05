'use client';

import { useState } from 'react';
import type { PlanId } from '@soleup/shared';
import { Button } from './ui';

/** Starts a Stripe Checkout session for the chosen plan. */
export function CheckoutButton({
  planId,
  label,
  variant = 'primary',
}: {
  planId: PlanId;
  label: string;
  variant?: 'primary' | 'reward' | 'secondary';
}) {
  const [loading, setLoading] = useState(false);

  const start = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ planId }),
      });
      const data = (await res.json()) as { url?: string; error?: string };
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error ?? 'Checkout is not available yet. Please try again later.');
        setLoading(false);
      }
    } catch {
      alert('Something went wrong starting checkout.');
      setLoading(false);
    }
  };

  return (
    <Button variant={variant} onClick={start} disabled={loading} style={{ width: '100%' }}>
      {loading ? 'Redirecting…' : label}
    </Button>
  );
}
