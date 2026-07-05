import { createGuestStore, type KeyValueStore } from '@soleup/shared';

/**
 * chrome.storage.local adapter for the guest store, plus extension-only state.
 * The extension has no login of its own: it works as a guest (local data),
 * syncing to the cloud only when the user links an account on the web app.
 */
const chromeStore: KeyValueStore = {
  async get(key) {
    const res = await chrome.storage.local.get(key);
    const v = res[key];
    return typeof v === 'string' ? v : null;
  },
  async set(key, value) {
    await chrome.storage.local.set({ [key]: value });
  },
  async remove(key) {
    await chrome.storage.local.remove(key);
  },
};

/** Shared guest data (sessions/settings/world) on chrome.storage.local. */
export const guest = createGuestStore(chromeStore);

const EXT_KEYS = {
  nextReminderAt: 'soleup.ext.nextReminderAt',
  // smart timing — sitting-debt tracking. Stored as timestamps (not a ticking
  // counter) so the debt survives the MV3 service worker sleeping/waking: it's
  // always recomputed from elapsed time, never incremented in memory.
  sitSinceAt: 'soleup.ext.sitSinceAt', // when the current sitting stretch began (active)
  lastActiveAt: 'soleup.ext.lastActiveAt', // last time we observed "active"
  lastBreakAt: 'soleup.ext.lastBreakAt', // last time a reminder fired (ceiling/floor anchor)
  meetingUntil: 'soleup.ext.meetingUntil', // pause reminders until this ts (0 = off)
} as const;

async function getNum(key: string): Promise<number | null> {
  const res = await chrome.storage.local.get(key);
  const v = res[key];
  return typeof v === 'number' ? v : null;
}

export const ext = {
  async getNextReminderAt(): Promise<number | null> {
    return getNum(EXT_KEYS.nextReminderAt);
  },
  async setNextReminderAt(ts: number): Promise<void> {
    await chrome.storage.local.set({ [EXT_KEYS.nextReminderAt]: ts });
  },
};

/** Smart-timing state (extension-only, on chrome.storage.local). */
export const smart = {
  async get(): Promise<{
    sitSinceAt: number | null;
    lastActiveAt: number | null;
    lastBreakAt: number | null;
    meetingUntil: number | null;
  }> {
    const res = await chrome.storage.local.get([
      EXT_KEYS.sitSinceAt,
      EXT_KEYS.lastActiveAt,
      EXT_KEYS.lastBreakAt,
      EXT_KEYS.meetingUntil,
    ]);
    const num = (v: unknown): number | null => (typeof v === 'number' ? v : null);
    return {
      sitSinceAt: num(res[EXT_KEYS.sitSinceAt]),
      lastActiveAt: num(res[EXT_KEYS.lastActiveAt]),
      lastBreakAt: num(res[EXT_KEYS.lastBreakAt]),
      meetingUntil: num(res[EXT_KEYS.meetingUntil]),
    };
  },
  async set(patch: {
    sitSinceAt?: number | null;
    lastActiveAt?: number | null;
    lastBreakAt?: number | null;
    meetingUntil?: number | null;
  }): Promise<void> {
    const out: Record<string, number> = {};
    if (patch.sitSinceAt != null) out[EXT_KEYS.sitSinceAt] = patch.sitSinceAt;
    if (patch.lastActiveAt != null) out[EXT_KEYS.lastActiveAt] = patch.lastActiveAt;
    if (patch.lastBreakAt != null) out[EXT_KEYS.lastBreakAt] = patch.lastBreakAt;
    if (patch.meetingUntil != null) out[EXT_KEYS.meetingUntil] = patch.meetingUntil;
    if (Object.keys(out).length) await chrome.storage.local.set(out);
  },
  /** Reset the current sitting stretch (user stepped away / just took a break). */
  async resetSitting(): Promise<void> {
    await chrome.storage.local.remove(EXT_KEYS.sitSinceAt);
  },
  async clearMeeting(): Promise<void> {
    await chrome.storage.local.remove(EXT_KEYS.meetingUntil);
  },
};
