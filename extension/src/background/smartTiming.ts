import { smartTimingParams, type UserSettings } from '@soleup/shared';
import { smart } from '../storage';

/**
 * Smart timing (PRO) — remind based on REAL sitting, not a blind clock.
 *
 * Honesty & privacy: we never read tabs, URLs or page content. The only signal is
 * chrome.idle ("active" / "idle" / "locked") = whether you're at the machine. We
 * call that "sitting" (the enemy we sell against); we do NOT claim to detect the
 * exercise itself (the browser can't sense the body — gotcha #1). Skip stays the
 * honest explicit signal.
 *
 * MV3-safe: the service worker sleeps, so debt is NEVER an in-memory counter. It
 * is always recomputed from timestamps in chrome.storage (sitSinceAt/lastActiveAt)
 * on every wake — same self-heal philosophy as the reminder alarm (gotcha #24).
 *
 * Safety rails (addresses "what if smart never reminds me"):
 *  - FLOOR: never leave the user longer than ~one interval without a nudge. Even
 *    if signals are flaky, once `intervalMinutes` has passed since the last break
 *    AND the user is sitting, we fire. Smart can move/anticipate the nudge inside
 *    that window — never cancel it. The ONLY time a due nudge is skipped is when
 *    the user genuinely stepped away (debt reset) — which is the desired result.
 *  - CEILING: never fire more often than the minimum interval (anti-nagging).
 */

const MIN_INTERVAL_MINUTES = 5;
const MIN_MS = 60_000;

/** What the caller should do this tick. */
export type SmartDecision = 'fire' | 'wait' | 'skip';

/**
 * chrome.idle detection interval (seconds). Short enough to notice a natural
 * micro-pause (you stop typing/scrolling) so we can fire at a non-disruptive
 * moment (#10), without being a heavy poll — idle is event-driven, not polled.
 */
export const IDLE_DETECTION_SECONDS = 30;

/**
 * Record an idle-state change. "active" extends/continues the current sitting
 * stretch; "idle"/"locked" past the away threshold means the user got up → reset
 * the stretch so they don't get nudged for sitting they didn't do.
 */
export async function onIdleState(
  state: chrome.idle.IdleState,
  settings: UserSettings,
): Promise<void> {
  const now = Date.now();
  const { awayResetSec } = smartTimingParams(settings.smartSensitivity);
  const s = await smart.get();

  if (state === 'active') {
    // returning to active after being away long enough = a fresh sitting stretch
    const wasAway =
      s.lastActiveAt != null && now - s.lastActiveAt > awayResetSec * 1000;
    if (s.sitSinceAt == null || wasAway) {
      await smart.set({ sitSinceAt: now, lastActiveAt: now });
    } else {
      await smart.set({ lastActiveAt: now });
    }
    return;
  }

  // idle or locked → they stepped away; clear the sitting debt
  await smart.resetSitting();
}

/** Toggle "I'm in a call" — pause reminders for `minutes` (debt keeps building). */
export async function setMeeting(on: boolean, minutes = 60): Promise<void> {
  if (on) await smart.set({ meetingUntil: Date.now() + minutes * MIN_MS });
  else await smart.clearMeeting();
}

export async function isInMeeting(): Promise<boolean> {
  const { meetingUntil } = await smart.get();
  return meetingUntil != null && meetingUntil > Date.now();
}

/**
 * The core decision, evaluated on each tick. Pure-ish: reads stored timestamps,
 * returns what to do. Does NOT mutate state except marking the meeting as ended.
 *
 * @param intervalMinutes the Pro cadence — used as the FLOOR anchor.
 */
export async function decide(
  settings: UserSettings,
  intervalMinutes: number,
): Promise<SmartDecision> {
  const now = Date.now();
  const params = smartTimingParams(settings.smartSensitivity);
  const interval = Math.max(MIN_INTERVAL_MINUTES, intervalMinutes);
  const s = await smart.get();

  // CEILING: never nag more often than the min interval since the last break.
  if (s.lastBreakAt != null && now - s.lastBreakAt < MIN_INTERVAL_MINUTES * MIN_MS) {
    return 'skip';
  }

  // Meeting mode: hold the nudge (debt keeps accruing via sitSinceAt). When the
  // meeting just ended, fall through so the next tick can fire the "welcome back".
  if (s.meetingUntil != null && s.meetingUntil > now) return 'wait';

  // FLOOR: if a whole interval has passed since the last break and the user is at
  // the machine (we have an active stretch), fire regardless of debt nuance — the
  // user must never be left longer than one interval.
  const sinceBreak = s.lastBreakAt == null ? Infinity : now - s.lastBreakAt;
  const sitting = s.sitSinceAt != null;
  if (sitting && sinceBreak >= interval * MIN_MS) return 'fire';

  if (!sitting) return 'skip'; // genuinely away → no nudge (desired)

  // Debt = how long this active sitting stretch has lasted.
  const debtMs = now - (s.sitSinceAt as number);
  const dueMs = params.sitThresholdMin * MIN_MS;
  if (debtMs < dueMs) return 'skip'; // not sitting long enough yet

  // Due. Prefer to fire at a natural micro-pause: if the user is mid-burst
  // (observed active very recently), wait — but only up to the micro-pause
  // window, after which fire anyway so we never stall indefinitely (#10).
  const sinceActive = s.lastActiveAt == null ? Infinity : now - s.lastActiveAt;
  const inMicroPause = sinceActive >= IDLE_DETECTION_SECONDS * 1000;
  const overdueMs = debtMs - dueMs;
  if (inMicroPause || overdueMs >= params.microPauseWindowMin * MIN_MS) return 'fire';

  return 'wait';
}

/** Mark that a break just happened — anchors the ceiling/floor + resets sitting. */
export async function markBreakFired(): Promise<void> {
  await smart.set({ lastBreakAt: Date.now() });
  await smart.resetSitting();
  await smart.clearMeeting();
}
