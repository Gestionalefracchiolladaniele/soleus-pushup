'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';

/**
 * Counts DOWN from `from` to 0 once, one step per `stepMs`, then stops at 0.
 * Starts when it scrolls into view. Respects reduced motion (shows 0 at once).
 * Used for the hero caption "60 → 0 seconds".
 */
export function CountDown({
  from = 60,
  stepMs = 1000,
  className,
  style,
}: {
  from?: number;
  stepMs?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState(from);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setDisplay(0);
      return;
    }

    let interval: ReturnType<typeof setInterval> | null = null;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !started.current) {
            started.current = true;
            interval = setInterval(() => {
              setDisplay((n) => {
                if (n <= 0) {
                  if (interval) clearInterval(interval);
                  return 0;
                }
                return n - 1;
              });
            }, stepMs);
            obs.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      if (interval) clearInterval(interval);
    };
  }, [from, stepMs]);

  return (
    <span ref={ref} className={className} style={style}>
      {display}
    </span>
  );
}
