/**
 * Core domain types — mirror the Supabase schema (supabase/migrations/0001_init.sql).
 * Used by web, extension, and guest store alike.
 */

export type SubscriptionStatus = 'free' | 'pro';

export type WorldType = 'aquarium' | 'garden' | 'anthill' | 'hive';

/** A user profile row (Supabase `users`). */
export interface UserProfile {
  id: string;
  email: string;
  name: string | null;
  subscriptionStatus: SubscriptionStatus;
  /** ISO string. null = lifetime (no expiry) when status is 'pro'. */
  premiumExpiresAt: string | null;
  disclaimerAccepted: boolean;
  createdAt: string;
}

/**
 * One exercise attempt (Supabase `sessions`).
 * `completed: true`  = the guided timer ran to the end ("Done", reliable proxy).
 * `completed: false` = the user pressed Skip (tracked, never punished hard).
 */
export interface Session {
  id: string;
  userId: string | null;
  /** seconds the session was meant to last */
  durationSec: number;
  completed: boolean;
  world: WorldType;
  /** ISO timestamp */
  createdAt: string;
}

/** Settings (Supabase `user_settings`). */
export interface UserSettings {
  /** reminder cadence — recommended 30-45, loosenable to 60+ */
  intervalMinutes: number;
  /** session length — 60-120s */
  sessionSeconds: number;
  /** "HH:MM" 24h — don't disturb outside work hours */
  workStart: string;
  workEnd: string;
  notificationsEnabled: boolean;
  activeWorld: WorldType;
  /**
   * How the extension reminds you at each interval:
   *  - 'notification' = silent system notification; click it to open the popup (gentle, default)
   *  - 'window'       = auto-open a small exercise window (top-right) with no click needed
   * Browsers can't auto-open the toolbar popup, so 'window' is the only true auto-start.
   */
  reminderMode: 'notification' | 'window';
  /**
   * Smart timing (PRO). When on, the extension reminds you based on REAL sitting
   * — it measures active screen time via chrome.idle (never page content/URLs) and
   * fires when you've actually been sitting, waits for a natural micro-pause, and
   * skips the nudge if you already got up. Off → the classic fixed-interval alarm.
   * A floor anchored to `intervalMinutes` guarantees you're never left more than
   * ~one interval without a nudge; a ceiling at the min interval prevents nagging.
   */
  smartTiming?: boolean;
  /**
   * How eager smart timing is. Maps to a sitting threshold + micro-pause window
   * via smartTimingParams(). 'standard' is the recommended default.
   */
  smartSensitivity?: 'gentle' | 'standard' | 'strict';
}

/** Concrete smart-timing parameters derived from the chosen sensitivity preset. */
export interface SmartTimingParams {
  /** minutes of REAL sitting (active screen time) before a break is "due" */
  sitThresholdMin: number;
  /** once due, how long we wait for a natural pause before firing anyway (min) */
  microPauseWindowMin: number;
  /** seconds of inactivity that counts as "stepped away" → resets the debt */
  awayResetSec: number;
}

/**
 * Single source of truth mapping a sensitivity preset to concrete numbers. Kept
 * here (like effectiveIntervalMinutes) so the extension never hard-codes them.
 * gentle = longer sitting before a nudge; strict = sooner.
 */
export function smartTimingParams(
  sensitivity: UserSettings['smartSensitivity'],
): SmartTimingParams {
  switch (sensitivity) {
    case 'gentle':
      return { sitThresholdMin: 50, microPauseWindowMin: 8, awayResetSec: 120 };
    case 'strict':
      return { sitThresholdMin: 25, microPauseWindowMin: 3, awayResetSec: 90 };
    case 'standard':
    default:
      return { sitThresholdMin: 35, microPauseWindowMin: 5, awayResetSec: 120 };
  }
}

/** Per user+world (Supabase `worlds_state`). */
export interface WorldState {
  world: WorldType;
  /** 0-1, recent consistency */
  clarity: number;
  /** ids of inhabitants the user has unlocked/seen */
  inhabitants: string[];
  /** user-given nickname for the world */
  name: string | null;
  /** custom names per inhabitant id (e.g. { guppy: "Nemo" }) — custom experience */
  nicknames?: Record<string, string>;
  /** which inhabitants show their label floating in the tank (id → on/off) */
  showInTank?: Record<string, boolean>;
  /**
   * Which biome/theme the user has chosen to display for this world. Themes unlock
   * by base-collection %; this remembers the picked one (a user can switch back to
   * an earlier biome). null = the world's default theme. Per-world, so a future
   * hive/anthill remembers its own active theme independently.
   */
  activeTheme?: string | null;
}

export const DEFAULT_SETTINGS: UserSettings = {
  intervalMinutes: 45,
  sessionSeconds: 60,
  workStart: '09:00',
  workEnd: '18:00',
  notificationsEnabled: true,
  activeWorld: 'aquarium',
  reminderMode: 'notification',
  smartTiming: false,
  smartSensitivity: 'standard',
};

/**
 * The fixed reminder cadence for FREE (and guest) users. Custom cadence is a Pro
 * feature, so a non-Pro user is always pinned to this value everywhere — web,
 * onboarding, and the extension ⚙ panel. Equal to DEFAULT_SETTINGS.intervalMinutes
 * so a fresh free user sees a consistent number across all surfaces.
 */
export const FREE_INTERVAL_MINUTES = 45;

/**
 * Reminder cadence allowed for this account. Pro keeps whatever it chose (clamped);
 * a non-Pro user is always forced back to FREE_INTERVAL_MINUTES. Use this as the
 * single source of truth wherever a cadence is read or displayed, so the value
 * can never drift (e.g. a stale 5 left in storage from earlier testing).
 */
export function effectiveIntervalMinutes(intervalMinutes: number, isPro: boolean): number {
  if (!isPro) return FREE_INTERVAL_MINUTES;
  return Math.max(5, Math.min(120, Math.round(intervalMinutes)));
}

export const DEFAULT_WORLD_STATE: WorldState = {
  world: 'aquarium',
  clarity: 0.5,
  inhabitants: [],
  name: null,
  activeTheme: null,
};

/** Everything the guest store holds locally, ready to push to the cloud on link. */
export interface GuestExport {
  sessions: Session[];
  settings: UserSettings;
  worldState: WorldState;
}
