'use client';

import { useState } from 'react';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';
import { Button, Card } from './ui';

/**
 * Free-but-required login — Google Sign-In only. There is no email/password: the
 * single "Continue with Google" button hands off to Supabase OAuth, which bounces
 * through Google and back to /auth/callback (the same handler that already
 * exchanges the OAuth code for a session). In preview (no Supabase env) it just
 * routes to the dashboard so the app is explorable with demo data.
 */
export function LoginForm({ next = '/dashboard' }: { next?: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const signInWithGoogle = async () => {
    setError(null);
    if (!isSupabaseConfigured) {
      window.location.href = next; // preview mode
      return;
    }
    const supabase = createClient();
    if (!supabase) {
      window.location.href = next;
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(next)}`,
      },
    });
    // On success the browser is already navigating to Google; we only land here
    // on error (the redirect never happened).
    if (error) {
      setLoading(false);
      setError(error.message);
    }
  };

  return (
    <Card
      style={{
        maxWidth: 440,
        width: '100%',
        padding: 36,
        boxShadow: '0 0 60px rgba(255,138,91,0.08), 0 24px 60px rgba(0,0,0,0.4)',
        border: '1px solid rgba(255,138,91,0.12)',
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: 26 }}>
        <div
          style={{
            width: 64,
            height: 64,
            margin: '0 auto',
            borderRadius: 18,
            background: 'rgba(255,138,91,0.08)',
            border: '1px solid rgba(255,138,91,0.18)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/soleup-icon.png"
            width={40}
            height={40}
            alt="SoleUp"
            style={{ objectFit: 'contain' }}
          />
        </div>
        <h1
          className="su-display"
          style={{ fontSize: 28, fontWeight: 800, color: 'var(--text-high)', marginTop: 16 }}
        >
          Welcome to SoleUp
        </h1>
        <p style={{ fontSize: 15, color: 'var(--text-mid)', marginTop: 8, lineHeight: 1.55 }}>
          Free account — no credit card. Sign in with Google to get started.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Button
          type="button"
          variant="primary"
          disabled={loading}
          onClick={signInWithGoogle}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 10,
          }}
        >
          <GoogleGlyph />
          {loading ? 'Redirecting…' : 'Continue with Google'}
        </Button>
        {error && (
          <p style={{ color: 'var(--warning)', fontSize: 13, textAlign: 'center' }}>{error}</p>
        )}
        <p
          style={{
            fontSize: 12,
            color: 'var(--text-low)',
            textAlign: 'center',
            lineHeight: 1.55,
          }}
        >
          By continuing you agree to our{' '}
          <a href="/terms" style={{ color: 'var(--brand)' }}>
            Terms
          </a>{' '}
          and{' '}
          <a href="/privacy" style={{ color: 'var(--brand)' }}>
            Privacy Policy
          </a>
          .
        </p>
        {!isSupabaseConfigured && (
          <p style={{ fontSize: 12, color: 'var(--text-low)', textAlign: 'center' }}>
            Preview mode — continues to the dashboard with sample data.
          </p>
        )}
      </div>
    </Card>
  );
}

/** Google "G" mark, sized for the button. */
function GoogleGlyph() {
  return (
    <svg width={18} height={18} viewBox="0 0 18 18" aria-hidden="true">
      <path
        fill="#FFC107"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z"
      />
      <path
        fill="#FF3D00"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"
        opacity={0}
      />
      <path
        fill="#4CAF50"
        d="M3.97 10.72A5.4 5.4 0 0 1 3.68 9c0-.6.1-1.18.29-1.72V4.95H.96A9 9 0 0 0 0 9c0 1.45.35 2.82.96 4.05l3.01-2.33z"
      />
      <path
        fill="#1976D2"
        d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A8.97 8.97 0 0 0 9 0 9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58z"
      />
      <path
        fill="#34A853"
        d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z"
      />
      <path
        fill="#4285F4"
        d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72l2.92 2.26c1.7-1.57 2.68-3.88 2.68-6.62z"
      />
    </svg>
  );
}
