import { proLabel, type UserProfile } from '@/lib/pro';
import { isPro } from '@soleup/shared';
import { ProBadge } from './ui';

export function AppTopbar({ profile, isDemo }: { profile: UserProfile; isDemo: boolean }) {
  const pro = isPro(profile);
  return (
    <header
      style={{
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 28px',
        borderBottom: '1px solid var(--border)',
        background: 'var(--bg-deep)',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}
    >
      {/* compact nav — only on phones (sidebar is hidden there) */}
      <nav className="su-mobile-nav" style={{ alignItems: 'center', gap: 14 }}>
        {[
          ['Home', '/dashboard'],
          ['World', '/world'],
          ['Stats', '/stats'],
          ['Settings', '/settings'],
        ].map(([label, href]) => (
          <a
            key={href}
            href={href}
            style={{ fontSize: 13, color: 'var(--text-mid)', textDecoration: 'none' }}
          >
            {label}
          </a>
        ))}
      </nav>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {pro && <ProBadge />}
        <span style={{ fontSize: 13, color: 'var(--text-mid)' }} className="su-hide-phone">
          {proLabel(profile)}
        </span>
        {isDemo && (
          <span
            style={{
              fontSize: 12,
              color: 'var(--sun)',
              background: 'rgba(255,200,97,0.1)',
              padding: '3px 10px',
              borderRadius: 9999,
            }}
          >
            Preview data
          </span>
        )}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        {/* active status pill (orange) — matches the prototype */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 7,
            background: 'rgba(255,138,91,0.08)',
            border: '1px solid rgba(255,138,91,0.22)',
            borderRadius: 9999,
            padding: '6px 14px',
          }}
        >
          <span
            style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: 'var(--brand)',
              animation: 'su-dotPulse 2s ease-in-out infinite',
            }}
          />
          <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--brand)' }}>Active</span>
        </div>
        {!pro && (
          <a
            href="/pricing"
            style={{ fontSize: 13, fontWeight: 700, color: 'var(--brand)', textDecoration: 'none' }}
          >
            Upgrade to Pro
          </a>
        )}
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: '50%',
            background: 'linear-gradient(135deg,var(--coral),var(--sun))',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 13,
            fontWeight: 700,
            color: 'var(--bg-deep)',
          }}
        >
          {(profile.name ?? profile.email ?? '?').charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}
