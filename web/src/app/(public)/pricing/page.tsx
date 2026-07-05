import { AuroraBackground } from '@/components/AuroraBackground';
import { CheckoutButton } from '@/components/CheckoutButton';
import { Card, Eyebrow } from '@/components/ui';
import { FEATURE_MATRIX, PLANS } from '@soleup/shared';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pricing',
  description:
    'SoleUp pricing — a generous free plan, and Pro for the full collection, history and comparisons.',
};

export default function PricingPage() {
  return (
    <main
      style={{
        padding: '128px clamp(20px,5vw,60px) 96px',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--bg-deep)',
      }}
    >
      <AuroraBackground />
      <div
        className="su-container"
        style={{ textAlign: 'center', marginBottom: 56, position: 'relative', zIndex: 1 }}
      >
        <Eyebrow>Pricing</Eyebrow>
        <h1
          className="su-display"
          style={{
            fontSize: 46,
            fontWeight: 800,
            color: 'var(--text-high)',
            marginBottom: 16,
          }}
        >
          Start free. Go Pro when you&apos;re hooked.
        </h1>
        <p style={{ fontSize: 17, color: 'var(--text-mid)', maxWidth: 560, margin: '0 auto' }}>
          The daily habit is free. Pro unlocks your full aquarium, long-term history and time
          comparisons.
        </p>
      </div>

      {/* Plans */}
      <div
        className="su-container su-stack-md"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3,1fr)',
          gap: 24,
          marginBottom: 72,
          position: 'relative',
          zIndex: 1,
        }}
      >
        {PLANS.map((plan) => (
          <Card
            key={plan.id}
            style={{
              position: 'relative',
              border: plan.highlight ? '1.5px solid var(--brand)' : '1px solid var(--border)',
              boxShadow: plan.highlight ? 'var(--glow-brand)' : 'none',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            {plan.highlight && (
              <span
                style={{
                  position: 'absolute',
                  top: -12,
                  left: '50%',
                  transform: 'translateX(-50%)',
                  background: 'var(--brand)',
                  color: 'var(--bg-deep)',
                  fontSize: 12,
                  fontWeight: 700,
                  padding: '4px 14px',
                  borderRadius: 9999,
                }}
              >
                Best value
              </span>
            )}
            <h2
              style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-high)', marginBottom: 8 }}
            >
              {plan.name}
            </h2>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 6 }}>
              <span
                className="su-display"
                style={{ fontSize: 40, fontWeight: 800, color: 'var(--text-high)' }}
              >
                {plan.price}
              </span>
              <span style={{ fontSize: 14, color: 'var(--text-low)' }}>{plan.cadence}</span>
            </div>
            {plan.trialDays && (
              <p style={{ fontSize: 13, color: 'var(--sun)', fontWeight: 600, marginBottom: 12 }}>
                {plan.trialDays}-day free trial
              </p>
            )}
            <p
              style={{
                fontSize: 14,
                color: 'var(--text-mid)',
                lineHeight: 1.6,
                marginBottom: 24,
                flex: 1,
              }}
            >
              {plan.blurb}
            </p>
            <CheckoutButton
              planId={plan.id}
              label={plan.trialDays ? 'Start free trial' : 'Choose plan'}
              variant={plan.highlight ? 'primary' : 'secondary'}
            />
          </Card>
        ))}
      </div>

      {/* Free vs Pro */}
      <div className="su-container" style={{ maxWidth: 760, position: 'relative', zIndex: 1 }}>
        <h2
          className="su-display"
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: 'var(--text-high)',
            textAlign: 'center',
            marginBottom: 32,
          }}
        >
          Free vs Pro
        </h2>
        <Card style={{ padding: 0, overflow: 'hidden' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)' }}>
                <th style={th('left')}>Feature</th>
                <th style={th('center')}>Free</th>
                <th style={{ ...th('center'), color: 'var(--brand)' }}>Pro</th>
              </tr>
            </thead>
            <tbody>
              {FEATURE_MATRIX.map((row) => (
                <tr key={row.label} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={td('left')}>{row.label}</td>
                  <td style={td('center')}>{cell(row.free)}</td>
                  <td style={td('center')}>{cell(row.pro)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <p style={{ fontSize: 13, color: 'var(--text-low)', textAlign: 'center', marginTop: 20 }}>
          Prices in EUR. Payments handled securely by Stripe. Cancel anytime.
        </p>
      </div>
    </main>
  );
}

function cell(v: string | boolean) {
  if (v === true) return <span style={{ color: 'var(--positive)' }}>✓</span>;
  if (v === false) return <span style={{ color: 'var(--text-low)' }}>—</span>;
  return <span style={{ color: 'var(--text-mid)', fontSize: 13 }}>{v}</span>;
}

const th = (align: 'left' | 'center'): React.CSSProperties => ({
  textAlign: align,
  padding: '16px 20px',
  fontSize: 13,
  fontWeight: 600,
  color: 'var(--text-mid)',
});
const td = (align: 'left' | 'center'): React.CSSProperties => ({
  textAlign: align,
  padding: '14px 20px',
  fontSize: 14,
  color: 'var(--text-high)',
});
