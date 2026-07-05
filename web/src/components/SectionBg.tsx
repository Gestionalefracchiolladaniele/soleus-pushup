import type { CSSProperties, ReactNode } from 'react';
import { AuroraBackground } from './AuroraBackground';

/**
 * Section wrapper that gives a consistent warm aurora background and SOFT seams
 * (top/bottom gradient fades) so adjacent sections blend instead of showing a
 * hard line. Reused on the landing and across app/auth/onboarding/pricing.
 */
export function SectionBg({
  children,
  id,
  padding = '96px clamp(20px,5vw,60px)',
  base = 'var(--bg-deep)',
  aurora = true,
  seamTop = true,
  seamBottom = true,
  style,
  innerStyle,
}: {
  children: ReactNode;
  id?: string;
  padding?: string;
  base?: string;
  aurora?: boolean;
  seamTop?: boolean;
  seamBottom?: boolean;
  style?: CSSProperties;
  innerStyle?: CSSProperties;
}) {
  return (
    <section
      id={id}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: base,
        padding,
        ...style,
      }}
    >
      {aurora && <AuroraBackground />}
      {/* soft seams: fade to the page background at the top and bottom edges */}
      {seamTop && <Seam where="top" />}
      {seamBottom && <Seam where="bottom" />}
      <div className="su-container" style={{ position: 'relative', zIndex: 1, ...innerStyle }}>
        {children}
      </div>
    </section>
  );
}

function Seam({ where }: { where: 'top' | 'bottom' }) {
  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        [where]: 0,
        height: 120,
        background:
          where === 'top'
            ? 'linear-gradient(to bottom, var(--bg-deep) 0%, transparent 100%)'
            : 'linear-gradient(to top, var(--bg-deep) 0%, transparent 100%)',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    />
  );
}
