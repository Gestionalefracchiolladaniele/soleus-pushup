import { DISCLAIMER } from '@soleup/shared';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Terms of Service' };

export default function TermsPage() {
  return (
    <main style={{ padding: '128px clamp(20px,5vw,60px) 96px' }}>
      <article
        className="su-container"
        style={{ maxWidth: 760, color: 'var(--text-mid)', lineHeight: 1.75 }}
      >
        <h1
          className="su-display"
          style={{ fontSize: 40, fontWeight: 800, color: 'var(--text-high)', marginBottom: 8 }}
        >
          Terms of Service
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-low)', marginBottom: 32 }}>
          Last updated: {new Date().getFullYear()}
        </p>

        <Section title="The service">
          SoleUp is a desk-wellness tool: a browser extension that reminds you to do the soleus
          push-up, plus a web app for your stats, aquarium and settings. A free plan is available;
          Pro is a paid subscription.
        </Section>
        <Section title="Medical disclaimer">
          <em>{DISCLAIMER}</em> Consult a professional before changing your activity if you have any
          health concerns.
        </Section>
        <Section title="Subscriptions & billing">
          Pro is billed through Stripe on the plan you choose (weekly, annual or lifetime). The
          weekly plan includes a free trial. You can cancel anytime; access continues until the end
          of the paid period.
        </Section>
        <Section title="Acceptable use">
          Don’t abuse, reverse-engineer or resell the service. We may suspend accounts that do.
        </Section>
        <Section title="Contact">Questions? Email support@soleup.app.</Section>
      </article>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section style={{ marginBottom: 28 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-high)', marginBottom: 8 }}>
        {title}
      </h2>
      <p>{children}</p>
    </section>
  );
}
