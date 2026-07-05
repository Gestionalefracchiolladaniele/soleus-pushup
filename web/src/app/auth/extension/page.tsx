'use client';

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';

/**
 * Extension auth bridge. The browser extension opens this page inside
 * chrome.identity.launchWebAuthFlow. If the user has a live web session, we
 * hand the access/refresh tokens back to the extension by redirecting to its
 * `redirect_uri` (https://<extension-id>.chromiumapp.org/) with the tokens in
 * the URL fragment — fragments are never sent to a server, so this is safe.
 * If not signed in, we bounce to /login and come back here afterwards.
 */
export default function ExtensionAuthBridge() {
  const [status, setStatus] = useState<'working' | 'need-login' | 'error' | 'done'>('working');

  useEffect(() => {
    (async () => {
      const params = new URLSearchParams(window.location.search);
      const redirectUri = params.get('redirect_uri');
      if (!redirectUri) {
        setStatus('error');
        return;
      }

      const supabase = createClient();
      if (!supabase) {
        setStatus('error');
        return;
      }

      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        // send the user to log in, then return to this exact URL
        const back = encodeURIComponent(window.location.href);
        window.location.href = `/login?next=${back}`;
        setStatus('need-login');
        return;
      }

      const target = new URL(redirectUri);
      target.hash = new URLSearchParams({
        access_token: session.access_token,
        refresh_token: session.refresh_token,
        expires_at: String(session.expires_at ?? ''),
      }).toString();

      setStatus('done');
      window.location.href = target.toString();
    })();
  }, []);

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        background: 'var(--bg-deep)',
        color: 'var(--text-mid)',
        textAlign: 'center',
      }}
    >
      <div style={{ maxWidth: 420 }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>🐠</div>
        <h1
          className="su-display"
          style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-high)', marginBottom: 8 }}
        >
          {status === 'error' ? 'Something went wrong' : 'Connecting your extension…'}
        </h1>
        <p style={{ fontSize: 14, lineHeight: 1.6 }}>
          {status === 'error'
            ? 'Please open this from the SoleUp extension and try again.'
            : status === 'need-login'
              ? 'Taking you to sign in…'
              : 'Linking your account — this window will close automatically.'}
        </p>
      </div>
    </main>
  );
}
