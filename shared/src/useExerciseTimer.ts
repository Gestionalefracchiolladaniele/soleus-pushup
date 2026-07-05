'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Shared 0-click exercise timer (extension popup + onboarding "try now").
 * idle → countdown (3·2·1) → active → done. The timer is the only honest proxy
 * for "did the exercise" (the browser can't sense the body); Skip is explicit.
 */
export type TimerPhase = 'idle' | 'countdown' | 'active' | 'done';

export interface ExerciseTimerOptions {
  /** session length in seconds (default 60, range 60-120) */
  sessionSeconds?: number;
  /** total reps to count to (default = sessionSeconds / 2, ≈1 rep / 2s) */
  totalReps?: number;
  /** fires once when the timer reaches the end naturally (auto "Done") */
  onComplete?: () => void;
  /** fires when the user skips */
  onSkip?: () => void;
  /** auto-start the countdown on mount (the popup case = 0 clicks) */
  autoStart?: boolean;
}

export interface ExerciseTimerState {
  phase: TimerPhase;
  /** seconds remaining in the active phase */
  secondsLeft: number;
  /** 3 · 2 · 1 during the countdown phase, else 0 */
  countdown: number;
  /** reps done so far */
  reps: number;
  totalReps: number;
  /** 0-1 — drives the aquarium cleaning band */
  progress: number;
  start: () => void;
  skip: () => void;
  reset: () => void;
}

const COUNTDOWN_FROM = 3;
const TICK_MS = 100;

export function useExerciseTimer(options: ExerciseTimerOptions = {}): ExerciseTimerState {
  const sessionSeconds = options.sessionSeconds ?? 60;
  const totalReps = options.totalReps ?? Math.max(1, Math.round(sessionSeconds / 2));

  const [phase, setPhase] = useState<TimerPhase>('idle');
  const [countdown, setCountdown] = useState(0);
  const [elapsedMs, setElapsedMs] = useState(0);

  const rafRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const activeStartRef = useRef<number>(0);
  const onCompleteRef = useRef(options.onComplete);
  const onSkipRef = useRef(options.onSkip);
  onCompleteRef.current = options.onComplete;
  onSkipRef.current = options.onSkip;

  const clearTick = useCallback(() => {
    if (rafRef.current !== null) {
      clearInterval(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    clearTick();
    setPhase('idle');
    setCountdown(0);
    setElapsedMs(0);
  }, [clearTick]);

  // ── Active phase ticking ────────────────────────────────────────────────
  const beginActive = useCallback(() => {
    setPhase('active');
    activeStartRef.current = Date.now();
    setElapsedMs(0);
    clearTick();
    rafRef.current = setInterval(() => {
      const elapsed = Date.now() - activeStartRef.current;
      const total = sessionSeconds * 1000;
      if (elapsed >= total) {
        clearTick();
        setElapsedMs(total);
        setPhase('done');
        onCompleteRef.current?.();
      } else {
        setElapsedMs(elapsed);
      }
    }, TICK_MS);
  }, [clearTick, sessionSeconds]);

  // ── Countdown phase ─────────────────────────────────────────────────────
  const start = useCallback(() => {
    clearTick();
    setPhase('countdown');
    setCountdown(COUNTDOWN_FROM);
    let n = COUNTDOWN_FROM;
    rafRef.current = setInterval(() => {
      n -= 1;
      if (n <= 0) {
        clearTick();
        setCountdown(0);
        beginActive();
      } else {
        setCountdown(n);
      }
    }, 1000);
  }, [beginActive, clearTick]);

  const skip = useCallback(() => {
    clearTick();
    setPhase('idle');
    setCountdown(0);
    setElapsedMs(0);
    onSkipRef.current?.();
  }, [clearTick]);

  // Auto-start once, the first time autoStart becomes true. The popup gates
  // autoStart on `ready` (settings loaded), which flips AFTER mount — so an
  // effect with [] deps would run while autoStart is still false and never start
  // the timer (popup stuck on "Get ready", no countdown, can only Skip → badge
  // stays 0). Watch autoStart and start once; startedRef prevents re-starting
  // after a Skip returns the timer to idle.
  const autoStart = options.autoStart ?? false;
  const startedRef = useRef(false);
  useEffect(() => {
    if (autoStart && !startedRef.current) {
      startedRef.current = true;
      start();
    }
  }, [autoStart, start]);

  // clean up the ticking interval on unmount
  useEffect(() => clearTick, [clearTick]);

  const totalMs = sessionSeconds * 1000;
  const progress = phase === 'done' ? 1 : Math.min(1, elapsedMs / totalMs);
  const secondsLeft = Math.max(0, Math.ceil((totalMs - elapsedMs) / 1000));
  const reps = phase === 'done' ? totalReps : Math.min(totalReps, Math.floor(progress * totalReps));

  return {
    phase,
    secondsLeft,
    countdown,
    reps,
    totalReps,
    progress,
    start,
    skip,
    reset,
  };
}
