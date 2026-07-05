import { Button } from '@/components/ui';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Install the extension',
  description:
    'SoleUp sessions run in the browser extension — it reminds you and guides the 60-second heel raise.',
};

/**
 * Install-the-extension page. The CTA across the app points here (stable
 * internal route) so we never hard-code a store URL that may not exist yet.
 * When NEXT_PUBLIC_EXTENSION_URL is set (after publishing) we show the
 * "Add to Chrome" button; until then we show dev "load unpacked" instructions.
 */
export default function ExtensionPage() {
  const storeUrl = process.env.NEXT_PUBLIC_EXTENSION_URL;

  return (
    <main style={{ padding: '128px clamp(20px,5vw,60px) 96px' }}>
      <article className="su-container" style={{ maxWidth: 720 }}>
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
          <div style={{ fontSize: 52 }}>🐠</div>
          <h1
            className="su-display"
            style={{
              fontSize: 'clamp(30px,5vw,44px)',
              fontWeight: 800,
              color: 'var(--text-high)',
              margin: '12px 0 12px',
            }}
          >
            Install the SoleUp extension
          </h1>
          <p
            style={{
              fontSize: 16,
              color: 'var(--text-mid)',
              lineHeight: 1.7,
              maxWidth: 540,
              margin: '0 auto',
            }}
          >
            Exercises happen in the browser. The extension gently reminds you and guides the
            60-second heel raise — your aquarium clears as you keep the habit.
          </p>
        </div>

        {storeUrl ? (
          <div style={{ textAlign: 'center' }}>
            <Button
              variant="reward"
              href={storeUrl}
              style={{ fontSize: 16, padding: '16px 34px' }}
            >
              Add to Chrome — it&apos;s free
            </Button>
            <p style={{ fontSize: 13, color: 'var(--text-low)', marginTop: 16 }}>
              Free · No credit card · Works on any website
            </p>
          </div>
        ) : (
          <div
            style={{
              background: 'var(--bg-elevated)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              padding: 'clamp(20px,4vw,32px)',
            }}
          >
            <p
              style={{
                fontSize: 14,
                color: 'var(--brand-bright)',
                fontWeight: 600,
                marginBottom: 16,
              }}
            >
              Coming soon to the Chrome Web Store.
            </p>
            <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.7, marginBottom: 18 }}>
              In the meantime you can load the developer build:
            </p>
            <ol
              style={{
                fontSize: 14,
                color: 'var(--text-mid)',
                lineHeight: 1.9,
                paddingLeft: 20,
                margin: 0,
              }}
            >
              <li>
                Build the extension: <code style={codeStyle}>pnpm build:extension</code>
              </li>
              <li>
                Open <code style={codeStyle}>chrome://extensions</code> and turn on{' '}
                <strong>Developer mode</strong> (top-right).
              </li>
              <li>
                Click <strong>Load unpacked</strong> and select the{' '}
                <code style={codeStyle}>extension/dist</code> folder.
              </li>
              <li>SoleUp now lives in your toolbar and will start reminding you.</li>
            </ol>
          </div>
        )}
      </article>
    </main>
  );
}

const codeStyle: React.CSSProperties = {
  background: 'var(--bg-base)',
  border: '1px solid var(--border)',
  borderRadius: 6,
  padding: '2px 7px',
  fontSize: 13,
  color: 'var(--text-high)',
};
