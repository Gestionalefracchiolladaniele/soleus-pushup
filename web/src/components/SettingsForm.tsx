'use client';

import { Button, Card, ProBadge } from '@/components/ui';
import { DISCLAIMER, effectiveIntervalMinutes, type UserSettings } from '@soleup/shared';
import { useState } from 'react';

/**
 * Settings — 4 sections: Protocol · Account · Subscription · Connect extension.
 * Protocol customization is gated to Pro (free uses defaults). Persists via the
 * guest store locally in preview, and to Supabase when wired.
 */
export function SettingsForm({
  initial,
  isPro,
  proLabel,
  isDemo,
}: {
  initial: UserSettings;
  isPro: boolean;
  proLabel: string;
  isDemo: boolean;
}) {
  const [s, setS] = useState(initial);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [managing, setManaging] = useState(false);
  const [manageError, setManageError] = useState<string | null>(null);
  const lockProtocol = !isPro;

  // Open the Stripe Billing Portal (cancel / change card / invoices).
  const manageSubscription = async () => {
    setManageError(null);
    setManaging(true);
    try {
      const res = await fetch('/api/stripe/portal', { method: 'POST' });
      const data = (await res.json().catch(() => ({}))) as { url?: string; error?: string };
      if (!res.ok || !data.url) {
        throw new Error(data.error ?? 'Could not open the billing portal.');
      }
      window.location.href = data.url;
    } catch (e) {
      setManageError(e instanceof Error ? e.message : 'Could not open the billing portal.');
      setManaging(false);
    }
  };

  const deleteAccount = async () => {
    if (
      !window.confirm(
        'Delete your account and all your data permanently? This cannot be undone.',
      )
    )
      return;
    setDeleteError(null);
    setDeleting(true);
    try {
      const res = await fetch('/api/account', { method: 'DELETE' });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? 'Could not delete your account.');
      }
      window.location.href = '/';
    } catch (e) {
      setDeleteError(e instanceof Error ? e.message : 'Could not delete your account.');
      setDeleting(false);
    }
  };

  const save = async () => {
    setError(null);
    setSaving(true);
    try {
      const res = await fetch('/api/settings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ settings: s }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error ?? 'Could not save your settings.');
      }
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save your settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div style={{ display: 'grid', gap: 20, maxWidth: 860, margin: '0 auto', width: '100%' }}>
      <div style={{ marginBottom: 4 }}>
        <h1
          className="su-display"
          style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-high)', lineHeight: 1.1 }}
        >
          Settings
        </h1>
        <p style={{ fontSize: 14, color: 'var(--text-low)', marginTop: 4 }}>
          Protocol, account, subscription and the extension link.
        </p>
      </div>

      {/* 1 — Protocol */}
      <Card>
        <SectionHead title="Protocol" hint="Work hours are free · cadence is Pro" />
        {/* Work hours — FREE: they make reminders fire during your real day. */}
        <div className="su-stack-md" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
          <Field label="Work start">
            <input
              type="time"
              value={s.workStart}
              onChange={(e) => setS({ ...s, workStart: e.target.value })}
              style={inputStyle}
            />
          </Field>
          <Field label="Work end">
            <input
              type="time"
              value={s.workEnd}
              onChange={(e) => setS({ ...s, workEnd: e.target.value })}
              style={inputStyle}
            />
          </Field>
        </div>

        {/* Cadence + length — PRO: choose your own protocol. */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            marginTop: 18,
            marginBottom: 8,
          }}
        >
          <span style={{ fontSize: 12, color: 'var(--text-low)', fontWeight: 600 }}>Cadence</span>
          {lockProtocol && <ProBadge />}
        </div>
        <div
          className="su-stack-md"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: 16,
            opacity: lockProtocol ? 0.55 : 1,
            pointerEvents: lockProtocol ? 'none' : 'auto',
          }}
        >
          <Field label="Reminder every (min)">
            <input
              type="number"
              min={5}
              max={120}
              // free is pinned to the fixed cadence (block is locked anyway)
              value={effectiveIntervalMinutes(s.intervalMinutes, isPro)}
              onChange={(e) => setS({ ...s, intervalMinutes: +e.target.value })}
              style={inputStyle}
            />
          </Field>
          <Field label="Session length (sec)">
            <input
              type="number"
              min={60}
              max={120}
              value={s.sessionSeconds}
              onChange={(e) => setS({ ...s, sessionSeconds: +e.target.value })}
              style={inputStyle}
            />
          </Field>
        </div>
        {/* Smart timing — PRO: break when you've really been sitting. */}
        <div style={{ marginTop: 18, marginBottom: 8, display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 12, color: 'var(--text-low)', fontWeight: 600 }}>
            Smart timing
          </span>
          {lockProtocol && <ProBadge />}
        </div>
        <div
          style={{
            opacity: lockProtocol ? 0.55 : 1,
            pointerEvents: lockProtocol ? 'none' : 'auto',
          }}
        >
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              fontSize: 14,
              color: 'var(--text-mid)',
              marginBottom: 10,
            }}
          >
            <input
              type="checkbox"
              checked={!!s.smartTiming && isPro}
              onChange={(e) => setS({ ...s, smartTiming: e.target.checked })}
            />
            Remind me when I&apos;ve really been sitting (not just on a clock)
          </label>
          {s.smartTiming && isPro && (
            <Field label="How eager">
              <select
                value={s.smartSensitivity ?? 'standard'}
                onChange={(e) =>
                  setS({
                    ...s,
                    smartSensitivity: e.target.value as UserSettings['smartSensitivity'],
                  })
                }
                style={inputStyle}
              >
                <option value="gentle">Gentle — fewer nudges</option>
                <option value="standard">Standard</option>
                <option value="strict">Strict — more nudges</option>
              </select>
            </Field>
          )}
          <p style={{ fontSize: 12, color: 'var(--text-low)', marginTop: 6, lineHeight: 1.5 }}>
            Reads only whether you&apos;re active at your computer (never what you look at), and
            never leaves you longer than your interval without a break. Set it up in the extension.
          </p>
        </div>

        <div style={{ marginTop: 16, display: 'flex', gap: 12, alignItems: 'center' }}>
          <Button variant="primary" onClick={save} disabled={saving}>
            {saving ? 'Saving…' : 'Save changes'}
          </Button>
          {saved && <span style={{ color: 'var(--positive)', fontSize: 14 }}>Saved ✓</span>}
          {error && <span style={{ color: 'var(--warning)', fontSize: 14 }}>{error}</span>}
          {lockProtocol && (
            <a
              href="/pricing"
              style={{ fontSize: 13, color: 'var(--brand)', textDecoration: 'none' }}
            >
              Unlock interval & hours with Pro →
            </a>
          )}
        </div>
      </Card>

      {/* 1b — Reminders (NOT gated: how you're nudged is a base preference) */}
      <Card>
        <SectionHead title="Reminders" />
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            fontSize: 14,
            color: 'var(--text-mid)',
            marginBottom: 16,
          }}
        >
          <input
            type="checkbox"
            checked={s.notificationsEnabled}
            onChange={(e) => setS({ ...s, notificationsEnabled: e.target.checked })}
          />
          Silent desktop notifications
        </label>
        <Field label="Reminder style">
          <select
            value={s.reminderMode}
            onChange={(e) =>
              setS({ ...s, reminderMode: e.target.value as UserSettings['reminderMode'] })
            }
            style={inputStyle}
          >
            <option value="notification">Gentle notification — click to start</option>
            <option value="window">Open a small exercise window automatically</option>
          </select>
        </Field>
        <p style={{ fontSize: 12, color: 'var(--text-low)', marginTop: 6, lineHeight: 1.5 }}>
          Browsers can&apos;t auto-open the toolbar popup, so &ldquo;window&rdquo; is the only true
          hands-free start — a small window appears top-right at each interval.
        </p>
      </Card>

      {/* 2 — Account */}
      <Card>
        <SectionHead title="Account" />
        <p style={{ fontSize: 14, color: 'var(--text-mid)', marginBottom: 14 }}>
          Signed in {isDemo ? '(preview)' : ''}.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Button variant="ghost" href="/api/auth/signout">
            Log out
          </Button>
          <Button
            variant="ghost"
            style={{ color: 'var(--neutral-down)' }}
            disabled={deleting}
            onClick={deleteAccount}
          >
            {deleting ? 'Deleting…' : 'Delete account'}
          </Button>
        </div>
        {deleteError && (
          <p style={{ color: 'var(--warning)', fontSize: 13, marginTop: 10 }}>{deleteError}</p>
        )}
        <p
          style={{
            fontSize: 12,
            color: 'var(--text-low)',
            marginTop: 16,
            lineHeight: 1.6,
            fontStyle: 'italic',
          }}
        >
          {DISCLAIMER}
        </p>
      </Card>

      {/* 3 — Subscription */}
      <Card>
        <SectionHead title="Subscription" />
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {isPro && <ProBadge />}
            <span style={{ fontSize: 15, color: 'var(--text-high)' }}>{proLabel}</span>
          </div>
          {isPro ? (
            <Button
              variant="ghost"
              style={{ color: 'var(--neutral-down)' }}
              disabled={managing}
              onClick={manageSubscription}
            >
              {managing ? 'Opening…' : 'Manage subscription'}
            </Button>
          ) : (
            <Button variant="reward" href="/pricing">
              Upgrade to Pro
            </Button>
          )}
        </div>
        {manageError && (
          <p style={{ color: 'var(--warning)', fontSize: 13, marginTop: 10 }}>{manageError}</p>
        )}
      </Card>

      {/* 4 — Extension */}
      <Card>
        <SectionHead title="Browser extension" />
        <p style={{ fontSize: 14, color: 'var(--text-mid)', marginBottom: 14, lineHeight: 1.6 }}>
          Exercises happen in the extension. To sync your data, open the extension popup and click{' '}
          <strong style={{ color: 'var(--text-high)' }}>Connect account</strong> — no codes needed.
        </p>
        <Button variant="secondary" href="/extension">
          Get the extension
        </Button>
      </Card>
    </div>
  );
}

function SectionHead({ title, hint, pro }: { title: string; hint?: string; pro?: boolean }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
      <h2 style={{ fontSize: 18, fontWeight: 700, color: 'var(--text-high)' }}>{title}</h2>
      {pro && <ProBadge />}
      {hint && <span style={{ fontSize: 12, color: 'var(--text-low)' }}>{hint}</span>}
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
      <span style={{ fontSize: 13, color: 'var(--text-mid)', fontWeight: 500 }}>{label}</span>
      {children}
    </label>
  );
}

const inputStyle: React.CSSProperties = {
  background: 'var(--bg-base)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  padding: '11px 14px',
  color: 'var(--text-high)',
  fontSize: 15,
  width: '100%',
};
