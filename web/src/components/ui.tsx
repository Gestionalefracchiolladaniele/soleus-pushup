import type { CSSProperties, ReactNode } from 'react';

/** Small set of brand-consistent primitives shared across the web app. */

export function Card({ children, style }: { children: ReactNode; style?: CSSProperties }) {
  return (
    <div
      style={{
        background: 'var(--bg-elevated)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius-lg)',
        padding: 24,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  style,
  disabled,
}: {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'reward';
  href?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  style?: CSSProperties;
  disabled?: boolean;
}) {
  const base: CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    fontFamily: 'var(--font-inter), sans-serif',
    fontSize: 15,
    fontWeight: 700,
    padding: '13px 26px',
    borderRadius: 'var(--radius-full)',
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    textDecoration: 'none',
    letterSpacing: '-0.01em',
    opacity: disabled ? 0.5 : 1,
    transition: 'all .2s ease',
  };
  const variants: Record<string, CSSProperties> = {
    primary: { background: 'var(--brand)', color: 'var(--bg-deep)' },
    reward: { background: 'var(--coral)', color: 'var(--bg-deep)' },
    secondary: {
      background: 'transparent',
      color: 'var(--brand)',
      border: '1.5px solid var(--brand)',
    },
    ghost: { background: 'transparent', color: 'var(--text-mid)' },
  };
  const css = { ...base, ...variants[variant], ...style };
  if (href) {
    return (
      <a href={href} style={css}>
        {children}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} disabled={disabled} style={css}>
      {children}
    </button>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span
      style={{
        display: 'inline-block',
        fontSize: 11,
        fontWeight: 600,
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
        color: 'var(--sun)',
        marginBottom: 14,
      }}
    >
      {children}
    </span>
  );
}

export function StatNumber({ value, label }: { value: ReactNode; label: ReactNode }) {
  return (
    <div>
      <div
        className="su-display"
        style={{ fontSize: 40, fontWeight: 800, color: 'var(--brand-bright)', lineHeight: 1 }}
      >
        {value}
      </div>
      <p style={{ fontSize: 14, color: 'var(--text-mid)', marginTop: 8 }}>{label}</p>
    </div>
  );
}

export function ProBadge() {
  return (
    <span
      style={{
        fontSize: 11,
        fontWeight: 700,
        color: 'var(--sun)',
        background: 'rgba(255,200,97,0.1)',
        border: '1px solid rgba(255,200,97,0.28)',
        borderRadius: 'var(--radius-full)',
        padding: '3px 10px',
      }}
    >
      PRO
    </span>
  );
}
