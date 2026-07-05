export function PublicFooter() {
  return (
    <footer
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--bg-deep)',
        borderTop: '1px solid var(--border)',
        padding: '64px clamp(20px,5vw,60px) 32px',
      }}
    >
      {/* subtle warm glow line at the very top */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          top: -1,
          left: 0,
          right: 0,
          height: 1,
          background: 'linear-gradient(90deg, transparent, rgba(255,138,91,0.4), transparent)',
        }}
      />

      <div className="su-container">
        {/* link columns: brand + 3 link groups */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.6fr 1fr 1fr 1fr',
            gap: 'clamp(32px,5vw,64px)',
            paddingBottom: 48,
            borderBottom: '1px solid var(--border)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/soleup-icon.png"
                width={30}
                height={30}
                alt="SoleUp"
                style={{ objectFit: 'contain', borderRadius: 7 }}
              />
              <span
                className="su-display"
                style={{ fontSize: 17, fontWeight: 700, color: 'var(--text-high)' }}
              >
                SoleUp
              </span>
            </div>
            <p style={{ fontSize: 14, color: 'var(--text-mid)', lineHeight: 1.65, maxWidth: 260 }}>
              The desk break that keeps you energized — one minute of soleus push-ups at a time.
            </p>
          </div>

          <FooterCol
            title="Product"
            links={[
              { label: 'How it works', href: '/#how' },
              { label: 'The science', href: '/#science' },
              { label: 'Pricing', href: '/pricing' },
              { label: 'Log in', href: '/login' },
            ]}
          />
          <FooterCol
            title="Resources"
            links={[
              { label: 'Dashboard', href: '/dashboard' },
              { label: 'Your aquarium', href: '/world' },
              { label: 'Your stats', href: '/stats' },
            ]}
          />
          <FooterCol
            title="Legal"
            links={[
              { label: 'Privacy Policy', href: '/privacy' },
              { label: 'Terms of Service', href: '/terms' },
            ]}
          />
        </div>

        {/* bottom bar */}
        <div
          style={{
            paddingTop: 24,
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
            alignItems: 'center',
          }}
        >
          <p style={{ fontSize: 13, color: 'var(--text-low)' }}>
            © {new Date().getFullYear()} SoleUp. All rights reserved.
          </p>
          <p style={{ fontSize: 13, color: 'var(--text-low)' }}>Lift your heels, beat sitting.</p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p style={colHead}>{title}</p>
      <div style={colList}>
        {links.map((l) => (
          <a key={l.label} href={l.href} style={fLink}>
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}

const colHead: React.CSSProperties = {
  fontSize: 11,
  fontWeight: 600,
  color: 'var(--text-high)',
  letterSpacing: '0.1em',
  textTransform: 'uppercase',
  marginBottom: 16,
};
const colList: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 11 };
const fLink: React.CSSProperties = {
  fontSize: 14,
  color: 'var(--text-mid)',
  textDecoration: 'none',
};
