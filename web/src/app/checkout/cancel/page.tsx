import { AuroraBackground } from '@/components/AuroraBackground';
import { Button } from '@/components/ui';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Checkout cancelled' };

export default function CheckoutCancelPage() {
  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'grid',
        placeItems: 'center',
        padding: 24,
        textAlign: 'center',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--bg-deep)',
      }}
    >
      <AuroraBackground />
      <div style={{ maxWidth: 440, position: 'relative', zIndex: 1 }}>
        <h1
          className="su-display"
          style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-high)', marginBottom: 8 }}
        >
          No worries
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-mid)', lineHeight: 1.7, marginBottom: 24 }}>
          Checkout was cancelled — nothing was charged. The free plan keeps working, and you can
          upgrade anytime.
        </p>
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Button variant="secondary" href="/pricing">
            Back to pricing
          </Button>
          <Button variant="ghost" href="/dashboard">
            Go to dashboard
          </Button>
        </div>
      </div>
    </main>
  );
}
