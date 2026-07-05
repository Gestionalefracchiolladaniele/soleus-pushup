import { Button } from './ui';

export function PublicNav() {
  return (
    <nav
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 clamp(20px, 5vw, 60px)',
        background: 'rgba(10,31,43,0.93)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border)',
      }}
    >
      <a
        href="/"
        style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/soleup-icon.png"
          width={32}
          height={32}
          alt="SoleUp"
          style={{ objectFit: 'contain', borderRadius: 8 }}
        />
        <span
          className="su-display"
          style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-high)' }}
        >
          SoleUp
        </span>
      </a>
      <div style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
        <a href="/try" className="su-hide-phone" style={navLink}>
          Try it
        </a>
        <a href="/#how" style={navLink}>
          How it works
        </a>
        <a href="/#science" style={navLink}>
          Science
        </a>
        <a href="/pricing" style={navLink}>
          Pricing
        </a>
        <a href="/login" style={navLink}>
          Log in
        </a>
      </div>
      <Button variant="reward" href="/login" style={{ fontSize: 14, padding: '10px 22px' }}>
        Get started — free
      </Button>
    </nav>
  );
}

const navLink: React.CSSProperties = {
  fontSize: 14,
  color: 'var(--text-mid)',
  textDecoration: 'none',
  fontWeight: 500,
};
