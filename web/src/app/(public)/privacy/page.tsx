import { DISCLAIMER } from '@soleup/shared';
import type { Metadata } from 'next';

export const metadata: Metadata = { title: 'Privacy Policy' };

export default function PrivacyPage() {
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
          Privacy Policy
        </h1>
        <p style={{ fontSize: 13, color: 'var(--text-low)', marginBottom: 32 }}>
          Last updated: {new Date().getFullYear()}
        </p>

        <Section title="What we collect">
          When you create a free account we store your email and the data needed to run SoleUp: your
          exercise sessions, settings (reminder interval, work hours) and aquarium state. The
          browser extension can run as a guest, storing this data locally on your device until you
          choose to link an account.
        </Section>
        <Section title="How we use it">
          We use your data only to provide the product: showing your stats, your aquarium and
          syncing across devices. Payments are handled by Stripe; we never see or store your card
          details.
        </Section>
        <Section title="Your choices">
          You can export your data or delete your account at any time from Settings. Deleting your
          account removes your rows from our database.
        </Section>
        <Section title="Health note">
          <em>{DISCLAIMER}</em>
        </Section>
        <Section title="Contact">Questions? Email privacy@soleup.app.</Section>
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
