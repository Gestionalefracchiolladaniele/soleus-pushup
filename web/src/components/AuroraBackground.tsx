'use client';

import { useMemo } from 'react';

/**
 * Decorative background for the landing: slow-drifting warm "aurora" blobs plus
 * gently rising particles. Sits behind content (zIndex 0), purely cosmetic, and
 * collapses under prefers-reduced-motion via the CSS keyframes' media query.
 */
export function AuroraBackground() {
  const particles = useMemo(
    () =>
      // same distribution/feel as before — just more visible (opacity + glow)
      Array.from({ length: 18 }).map((_, i) => ({
        left: `${(i * 53) % 100}%`,
        size: 3 + ((i * 7) % 4),
        delay: (i * 1.3) % 16,
        duration: 16 + ((i * 3) % 12),
        hue: i % 2, // all warm: 0 coral, 1 sun
        opacity: 0.4 + ((i * 11) % 28) / 100,
      })),
    [],
  );

  // warm-only palette (no blue/teal in particles)
  const hueColor = ['rgba(255,138,91,', 'rgba(255,176,120,'];

  return (
    <div
      aria-hidden
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {/* rich orange gradient wash (base) — layered radial + linear, clearly warm */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(120% 90% at 12% 6%, rgba(255,138,91,0.22) 0%, transparent 46%),' +
            'radial-gradient(100% 80% at 92% 22%, rgba(255,138,91,0.18) 0%, transparent 50%),' +
            'radial-gradient(110% 90% at 78% 100%, rgba(255,107,58,0.18) 0%, transparent 52%),' +
            'linear-gradient(135deg, rgba(255,138,91,0.10) 0%, transparent 55%)',
        }}
      />

      {/* aurora blobs */}
      <div
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-8%',
          width: 'clamp(360px,42vw,640px)',
          height: 'clamp(360px,42vw,640px)',
          background: 'radial-gradient(circle, rgba(255,138,91,0.30) 0%, transparent 68%)',
          filter: 'blur(50px)',
          animation: 'su-aurora1 18s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '18%',
          right: '-12%',
          width: 'clamp(320px,38vw,560px)',
          height: 'clamp(320px,38vw,560px)',
          background: 'radial-gradient(circle, rgba(255,138,91,0.24) 0%, transparent 68%)',
          filter: 'blur(56px)',
          animation: 'su-aurora2 22s ease-in-out infinite',
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: '-12%',
          left: '30%',
          width: 'clamp(340px,40vw,600px)',
          height: 'clamp(340px,40vw,600px)',
          background: 'radial-gradient(circle, rgba(255,107,58,0.26) 0%, transparent 68%)',
          filter: 'blur(58px)',
          animation: 'su-aurora3 26s ease-in-out infinite',
        }}
      />

      {/* rising particles */}
      {particles.map((p, i) => (
        <span
          key={i}
          style={{
            position: 'absolute',
            bottom: -10,
            left: p.left,
            width: p.size,
            height: p.size,
            borderRadius: '50%',
            background: `${hueColor[p.hue]}${p.opacity})`,
            boxShadow: `0 0 7px ${hueColor[p.hue]}${Math.min(0.6, p.opacity + 0.12)})`,
            animation: `su-particle ${p.duration}s linear ${p.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
