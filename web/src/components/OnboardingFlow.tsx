'use client';

import { AquariumWidget } from '@/components/AquariumWidget';
import { AuroraBackground } from '@/components/AuroraBackground';
import { Button, Card } from '@/components/ui';
import {
  AquariumView,
  DEFAULT_SETTINGS,
  DISCLAIMER,
  doneMessage,
  EXERCISE_INSTRUCTION,
  getWorld,
  unlockedInhabitants,
  useExerciseTimer,
} from '@soleup/shared';
import { useState } from 'react';

/**
 * Short onboarding: (1) promise + aquarium, (2) work hours + interval + disclaimer,
 * (3) guided "try it now" demo (a PREVIEW — does NOT record a real session, D17),
 * then → Dashboard.
 */
export function OnboardingFlow() {
  const [step, setStep] = useState(0);
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [accepted, setAccepted] = useState(false);

  // Persist the chosen settings + disclaimer acceptance to Supabase, then advance.
  // Fire-and-forget: a transient save error shouldn't block onboarding (the user
  // can adjust the same fields later in Settings).
  const finishSetup = () => {
    void fetch('/api/settings', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ settings, disclaimerAccepted: true }),
    }).catch(() => {});
    setStep(2);
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 24,
        position: 'relative',
        overflow: 'hidden',
        background: 'var(--bg-deep)',
      }}
    >
      <AuroraBackground />
      <Card style={{ maxWidth: 560, width: '100%', padding: 36, position: 'relative', zIndex: 1 }}>
        <Dots step={step} total={3} />
        {step === 0 && <StepPromise onNext={() => setStep(1)} />}
        {step === 1 && (
          <StepFunctional
            settings={settings}
            setSettings={setSettings}
            accepted={accepted}
            setAccepted={setAccepted}
            onNext={finishSetup}
          />
        )}
        {step === 2 && <StepTry sessionSeconds={settings.sessionSeconds} />}
      </Card>
    </div>
  );
}

function Dots({ step, total }: { step: number; total: number }) {
  return (
    <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 24 }}>
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          style={{
            width: i === step ? 22 : 7,
            height: 7,
            borderRadius: 9999,
            background: i <= step ? 'var(--brand)' : 'var(--border)',
            transition: 'all .3s',
          }}
        />
      ))}
    </div>
  );
}

function StepPromise({ onNext }: { onNext: () => void }) {
  return (
    <div style={{ textAlign: 'center' }}>
      <h1
        className="su-display"
        style={{ fontSize: 26, fontWeight: 700, color: 'var(--text-high)', marginBottom: 10 }}
      >
        One minute. More energy.
      </h1>
      <p style={{ fontSize: 15, color: 'var(--text-mid)', lineHeight: 1.7, marginBottom: 20 }}>
        SoleUp nudges you to lift your heels from your chair — and your aquarium stays clear as you
        keep the habit.
      </p>
      <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: 24 }}>
        <AquariumWidget clarity={0.85} total={10} mode="clean" size="dashboard" rich />
      </div>
      <Button variant="primary" onClick={onNext} style={{ width: '100%' }}>
        Let&apos;s set it up
      </Button>
    </div>
  );
}

function StepFunctional({
  settings,
  setSettings,
  accepted,
  setAccepted,
  onNext,
}: {
  settings: typeof DEFAULT_SETTINGS;
  setSettings: (s: typeof DEFAULT_SETTINGS) => void;
  accepted: boolean;
  setAccepted: (b: boolean) => void;
  onNext: () => void;
}) {
  return (
    <div>
      <h1
        className="su-display"
        style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-high)', marginBottom: 16 }}
      >
        A couple of quick questions
      </h1>
      <div
        className="su-stack-md"
        style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginBottom: 16 }}
      >
        <label style={fieldStyle}>
          <span style={labelStyle}>Work start</span>
          <input
            type="time"
            value={settings.workStart}
            onChange={(e) => setSettings({ ...settings, workStart: e.target.value })}
            style={inputStyle}
          />
        </label>
        <label style={fieldStyle}>
          <span style={labelStyle}>Work end</span>
          <input
            type="time"
            value={settings.workEnd}
            onChange={(e) => setSettings({ ...settings, workEnd: e.target.value })}
            style={inputStyle}
          />
        </label>
      </div>
      <p style={{ fontSize: 13, color: 'var(--text-low)', marginBottom: 16 }}>
        We&apos;ll nudge you about every <strong style={{ color: 'var(--text-mid)' }}>45 minutes</strong>{' '}
        during these hours — and never outside them. You can fine-tune the timing later with Pro.
      </p>
      <label
        style={{
          display: 'flex',
          gap: 10,
          alignItems: 'flex-start',
          fontSize: 13,
          color: 'var(--text-mid)',
          marginBottom: 20,
          lineHeight: 1.5,
        }}
      >
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          style={{ marginTop: 2 }}
        />
        <span>{DISCLAIMER}</span>
      </label>
      <Button variant="primary" onClick={onNext} disabled={!accepted} style={{ width: '100%' }}>
        Continue
      </Button>
    </div>
  );
}

function StepTry({ sessionSeconds }: { sessionSeconds: number }) {
  const [done, setDone] = useState(false);
  const timer = useExerciseTimer({
    sessionSeconds: Math.min(15, sessionSeconds),
    onComplete: () => setDone(true),
  });
  const world = getWorld('aquarium');
  const inhabitants = unlockedInhabitants(world, 10);
  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div style={{ textAlign: 'center' }}>
      <h1
        className="su-display"
        style={{ fontSize: 22, fontWeight: 700, color: 'var(--text-high)', marginBottom: 8 }}
      >
        Try it now
      </h1>
      <p style={{ fontSize: 14, color: 'var(--text-mid)', marginBottom: 18 }}>
        A quick preview — the real sessions run in the extension.
      </p>
      <div style={{ borderRadius: 16, overflow: 'hidden', marginBottom: 16 }}>
        <AquariumView
          worldType="aquarium"
          clarity={done ? 1 : 0.5}
          inhabitants={inhabitants}
          mode="clean"
          progress={done ? 1 : timer.progress}
          // a session is running once the user pressed Start (countdown/active),
          // so the water starts fully murky and clears top→down — no mid jump
          sessionActive={!done && timer.phase !== 'idle'}
          size="dashboard"
          reducedMotion={reducedMotion}
          rich
        />
      </div>

      {done ? (
        <>
          <p style={{ color: 'var(--positive)', fontSize: 16, fontWeight: 600, marginBottom: 8 }}>
            {doneMessage()}
          </p>
          <p style={{ fontSize: 13, color: 'var(--text-mid)', marginBottom: 18, lineHeight: 1.6 }}>
            Last step: add the extension so SoleUp can remind you while you work.
          </p>
          <Button variant="reward" href="/extension" style={{ width: '100%' }}>
            Install the extension
          </Button>
          <a
            href="/dashboard"
            style={{
              display: 'inline-block',
              marginTop: 14,
              fontSize: 13,
              color: 'var(--text-low)',
              textDecoration: 'none',
            }}
          >
            Skip for now — go to my dashboard
          </a>
        </>
      ) : timer.phase === 'idle' ? (
        <Button variant="primary" onClick={timer.start} style={{ width: '100%' }}>
          Start the demo
        </Button>
      ) : timer.phase === 'countdown' ? (
        <p
          className="su-display"
          style={{ fontSize: 40, fontWeight: 800, color: 'var(--brand-bright)' }}
        >
          {timer.countdown}
        </p>
      ) : (
        <>
          <p style={{ fontSize: 13, color: 'var(--text-mid)', marginBottom: 10 }}>
            {EXERCISE_INSTRUCTION}
          </p>
          <p
            className="su-display"
            style={{ fontSize: 28, fontWeight: 800, color: 'var(--brand-bright)' }}
          >
            {timer.reps}/{timer.totalReps}
          </p>
        </>
      )}
    </div>
  );
}

const fieldStyle: React.CSSProperties = { display: 'flex', flexDirection: 'column', gap: 6 };
const labelStyle: React.CSSProperties = { fontSize: 13, color: 'var(--text-mid)' };
const inputStyle: React.CSSProperties = {
  background: 'var(--bg-base)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  padding: '10px 12px',
  color: 'var(--text-high)',
  fontSize: 15,
};
