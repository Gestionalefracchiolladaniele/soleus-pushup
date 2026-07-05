'use client';

import { AuroraBackground } from '@/components/AuroraBackground';
import { Button, Card } from '@/components/ui';
import {
  AquariumView,
  doneMessage,
  EXERCISE_INSTRUCTION,
  getWorld,
  unlockedInhabitants,
  useExerciseTimer,
} from '@soleup/shared';
import { useEffect, useState } from 'react';

/**
 * "Soleus Snack" — a shareable, no-login, one-shot guided heel-raise anyone can
 * try in the browser (top-of-funnel + SEO). This is a PREVIEW, not a tracked
 * session: nothing is saved (real sessions only run in the extension, D16).
 * Reuses the shared timer, AquariumView and copy — same building blocks as the
 * onboarding "try it now" step, but standalone and mobile-first.
 */
export function TryClient() {
  const [done, setDone] = useState(false);
  const [shared, setShared] = useState(false);

  // a touch longer than the onboarding demo (a real "snack"), still short
  const timer = useExerciseTimer({
    sessionSeconds: 30,
    onComplete: () => setDone(true),
  });

  const world = getWorld('aquarium');
  const inhabitants = unlockedInhabitants(world, 12);

  const [reducedMotion, setReducedMotion] = useState(false);
  useEffect(() => {
    // matchMedia during render would mismatch hydration (gotcha #23)
    setReducedMotion(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const onShare = async () => {
    const shareData = {
      title: 'SoleUp',
      text: 'I just did a 30-second soleus push-up at my desk 🐠 Try it:',
      url: typeof window !== 'undefined' ? window.location.href : 'https://soleup.app/try',
    };
    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(shareData.url);
        setShared(true);
      }
    } catch {
      /* user cancelled the share sheet — no-op */
    }
  };

  return (
    <main
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 'clamp(16px,5vw,40px)',
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--bg-deep)',
      }}
    >
      <AuroraBackground />
      <Card
        style={{
          maxWidth: 460,
          width: '100%',
          padding: 'clamp(22px,5vw,34px)',
          position: 'relative',
          zIndex: 1,
          textAlign: 'center',
        }}
      >
        <p
          style={{
            fontSize: 12,
            letterSpacing: 1.5,
            textTransform: 'uppercase',
            color: 'var(--brand-bright)',
            fontWeight: 700,
            marginBottom: 8,
          }}
        >
          The 30-second desk break
        </p>
        <h1
          className="su-display"
          style={{
            fontSize: 'clamp(24px,6vw,30px)',
            fontWeight: 800,
            color: 'var(--text-high)',
            marginBottom: 8,
          }}
        >
          Try a soleus push-up
        </h1>
        <p
          style={{
            fontSize: 14,
            color: 'var(--text-mid)',
            lineHeight: 1.6,
            marginBottom: 18,
          }}
        >
          Lift your heels from your chair, keep a steady rhythm. Your aquarium clears as you go.
        </p>

        <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: 18 }}>
          <AquariumView
            worldType="aquarium"
            clarity={done ? 1 : 0.5}
            inhabitants={inhabitants}
            mode="clean"
            progress={done ? 1 : timer.progress}
            // session running → water starts fully murky and clears top→down
            sessionActive={!done && timer.phase !== 'idle'}
            size="dashboard"
            reducedMotion={reducedMotion}
            rich
          />
        </div>

        {done ? (
          <>
            <p
              style={{
                color: 'var(--positive)',
                fontSize: 16,
                fontWeight: 700,
                marginBottom: 8,
              }}
            >
              {doneMessage()}
            </p>
            <p
              style={{
                fontSize: 13,
                color: 'var(--text-mid)',
                lineHeight: 1.6,
                marginBottom: 18,
              }}
            >
              That&apos;s the whole idea — a tiny break every so often while you work.
            </p>
            <Button variant="reward" href="/extension" style={{ width: '100%', marginBottom: 10 }}>
              Add it to Chrome — free
            </Button>
            <Button variant="ghost" onClick={onShare} style={{ width: '100%', marginBottom: 6 }}>
              {shared ? 'Link copied ✓' : 'Share this'}
            </Button>
            <a
              href="/"
              style={{
                display: 'inline-block',
                marginTop: 8,
                fontSize: 13,
                color: 'var(--text-low)',
                textDecoration: 'none',
              }}
            >
              What is SoleUp?
            </a>
          </>
        ) : timer.phase === 'idle' ? (
          <Button variant="primary" onClick={timer.start} style={{ width: '100%' }}>
            Start
          </Button>
        ) : timer.phase === 'countdown' ? (
          <p
            className="su-display"
            style={{ fontSize: 44, fontWeight: 800, color: 'var(--brand-bright)' }}
          >
            {timer.countdown}
          </p>
        ) : (
          <>
            <p style={{ fontSize: 13, color: 'var(--text-mid)', marginBottom: 10, lineHeight: 1.5 }}>
              {EXERCISE_INSTRUCTION}
            </p>
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'center',
                gap: 14,
              }}
            >
              <span
                className="su-display"
                style={{ fontSize: 30, fontWeight: 800, color: 'var(--brand-bright)' }}
              >
                {timer.reps}/{timer.totalReps}
              </span>
              <span style={{ fontSize: 15, color: 'var(--text-low)' }}>{timer.secondsLeft}s</span>
            </div>
          </>
        )}
      </Card>
    </main>
  );
}
