'use client';

import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

/** App sidebar — collapsible (open/close), orange active item + "exercises total" card. */
const NAV = [
  { href: '/dashboard', label: 'Dashboard', icon: DashboardIcon },
  { href: '/world', label: 'World', icon: WorldIcon },
  { href: '/stats', label: 'Stats', icon: StatsIcon },
  { href: '/settings', label: 'Settings', icon: SettingsIcon },
];

export function AppSidebar({
  total = 0,
  nextLabel,
  nextRemaining,
  nextThreshold,
}: {
  total?: number;
  nextLabel?: string | null;
  nextRemaining?: number | null;
  nextThreshold?: number | null;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  // remember the choice across navigations
  useEffect(() => {
    const saved = localStorage.getItem('soleup.sidebar.collapsed');
    if (saved === '1') setCollapsed(true);
  }, []);
  const toggle = () => {
    setCollapsed((c) => {
      localStorage.setItem('soleup.sidebar.collapsed', c ? '0' : '1');
      return !c;
    });
  };

  const pct =
    nextThreshold && nextThreshold > 0 ? Math.min(100, (total / nextThreshold) * 100) : 100;

  return (
    <aside
      className="su-app-sidebar"
      style={{
        width: collapsed ? 72 : 232,
        flexShrink: 0,
        borderRight: '1px solid rgba(255,255,255,0.05)',
        background: 'var(--bg-deep)',
        padding: '24px 0',
        display: 'flex',
        flexDirection: 'column',
        position: 'sticky',
        top: 0,
        height: '100vh',
        transition: 'width 0.25s cubic-bezier(0.22,1,0.36,1)',
        overflow: 'hidden',
      }}
    >
      {/* brand + toggle */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: collapsed ? 'center' : 'space-between',
          padding: collapsed ? '0 0 24px' : '0 18px 24px',
          marginBottom: 12,
        }}
      >
        {!collapsed && (
          <a
            href="/dashboard"
            style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/soleup-icon.png"
              width={28}
              height={28}
              alt="SoleUp"
              style={{ objectFit: 'contain', borderRadius: 7 }}
            />
            <span
              className="su-display"
              style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-high)' }}
            >
              SoleUp
            </span>
          </a>
        )}
        <button
          onClick={toggle}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          title={collapsed ? 'Expand' : 'Collapse'}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: 30,
            height: 30,
            borderRadius: 8,
            border: '1px solid var(--border)',
            background: 'var(--bg-glass)',
            color: 'var(--text-mid)',
            cursor: 'pointer',
            flexShrink: 0,
          }}
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path
              d={collapsed ? 'M5.5 3l4 4.5-4 4.5' : 'M9.5 3l-4 4.5 4 4.5'}
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <nav
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 2,
          padding: collapsed ? '0 10px' : '0 12px',
          flex: 1,
        }}
      >
        {NAV.map((item) => {
          const active = pathname.startsWith(item.href);
          const color = active ? 'var(--brand)' : 'var(--text-low)';
          return (
            <a
              key={item.href}
              href={item.href}
              title={collapsed ? item.label : undefined}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: collapsed ? 'center' : 'flex-start',
                gap: 11,
                padding: collapsed ? '11px 0' : '10px 12px',
                borderRadius: 10,
                textDecoration: 'none',
                fontSize: 13,
                fontWeight: active ? 600 : 500,
                color,
                background: active ? 'rgba(255,138,91,0.1)' : 'transparent',
                border: active ? '1px solid rgba(255,138,91,0.18)' : '1px solid transparent',
              }}
            >
              <item.icon color={color} />
              {!collapsed && item.label}
            </a>
          );
        })}
      </nav>

      {/* exercises total card (hidden when collapsed) */}
      {!collapsed && (
        <div
          style={{
            margin: '0 12px',
            background: 'rgba(255,138,91,0.06)',
            border: '1px solid rgba(255,138,91,0.16)',
            borderRadius: 12,
            padding: 14,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 7, marginBottom: 6 }}>
            <span
              className="su-display"
              style={{ fontSize: 24, fontWeight: 800, color: 'var(--brand)' }}
            >
              {total}
            </span>
            <span style={{ fontSize: 12, color: 'var(--text-mid)', fontWeight: 500 }}>
              exercises total
            </span>
          </div>
          <div
            style={{
              background: 'rgba(255,255,255,0.06)',
              borderRadius: 9999,
              height: 4,
              overflow: 'hidden',
              marginBottom: 7,
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${pct}%`,
                background: 'linear-gradient(to right,var(--coral),var(--sun))',
                borderRadius: 9999,
              }}
            />
          </div>
          <p style={{ fontSize: 11, color: 'var(--text-low)', lineHeight: 1.5 }}>
            {nextLabel && nextRemaining != null
              ? `${nextRemaining} more → ${nextLabel}!`
              : 'Keep going to unlock more.'}
          </p>
        </div>
      )}
    </aside>
  );
}

function DashboardIcon({ color }: { color: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="1" width="6" height="6" rx="1.5" fill={color} />
      <rect x="9" y="1" width="6" height="6" rx="1.5" fill={color} opacity="0.5" />
      <rect x="1" y="9" width="6" height="6" rx="1.5" fill={color} opacity="0.5" />
      <rect x="9" y="9" width="6" height="6" rx="1.5" fill={color} opacity="0.5" />
    </svg>
  );
}
function WorldIcon({ color }: { color: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path
        d="M3 12V6l5-4 5 4v6H3Z"
        stroke={color}
        strokeWidth="1.3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="6" y="9" width="4" height="3" rx="1" stroke={color} strokeWidth="1.2" fill="none" />
    </svg>
  );
}
function StatsIcon({ color }: { color: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <polyline
        points="2,12 5,7 8,9 11,4 14,6"
        stroke={color}
        strokeWidth="1.3"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function SettingsIcon({ color }: { color: string }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="6" r="3" stroke={color} strokeWidth="1.3" fill="none" />
      <path
        d="M2.5 14C2.5 11.5 5 9.5 8 9.5s5.5 2 5.5 4.5"
        stroke={color}
        strokeWidth="1.3"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}
