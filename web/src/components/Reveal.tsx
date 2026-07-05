'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

/**
 * Wraps children in a scroll-reveal: starts hidden (su-reveal) and animates in
 * (.is-visible) once it scrolls into view. `delay` staggers grouped items.
 */
export function Reveal({
  children,
  delay = 0,
  style,
  as: Tag = 'div',
}: {
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
  as?: 'div' | 'section' | 'li';
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setVisible(true);
            obs.disconnect();
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <Tag
      // @ts-expect-error ref type varies by tag, all are HTMLElement
      ref={ref}
      className={`su-reveal${visible ? ' is-visible' : ''}`}
      style={{ transitionDelay: `${delay}ms`, ...style }}
    >
      {children}
    </Tag>
  );
}
