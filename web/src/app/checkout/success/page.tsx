import { AuroraBackground } from '@/components/AuroraBackground';
import { Button } from '@/components/ui';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Welcome to Pro' };

export default function CheckoutSuccessPage() {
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
      <div style={{ maxWidth: 460, position: 'relative', zIndex: 1 }}>
        <div style={{ fontSize: 56 }}>🎉</div>
        <h1
          className="su-display"
          style={{ fontSize: 30, fontWeight: 800, color: 'var(--text-high)', margin: '12px 0 8px' }}
        >
          You&apos;re Pro now
        </h1>
        <p style={{ fontSize: 16, color: 'var(--text-mid)', lineHeight: 1.7, marginBottom: 28 }}>
          Your full aquarium, long-term stats and time comparisons are unlocked. It may take a
          moment to reflect.
        </p>
        <Button variant="reward" href="/dashboard">
          Go to my dashboard
        </Button>
      </div>
    </main>
  );
}
