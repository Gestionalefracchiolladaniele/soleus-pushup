import {
  DEFAULT_SETTINGS,
  effectiveIntervalMinutes,
  reminderMessage,
  sessionsToday,
  type Session,
  type UserSettings,
} from '@soleup/shared';
import { ext, guest } from '../storage';
import { getLinkState, getProState, pullData, syncNow } from '../sync';
import {
  decide,
  IDLE_DETECTION_SECONDS,
  markBreakFired,
  onIdleState,
} from './smartTiming';

/**
 * Service worker: schedules gentle reminders within work hours, shows a SILENT
 * notification, and keeps a "done/target" progress badge on the toolbar icon.
 * No sound by default (CLAUDE.md). Min interval enforced at 5 minutes.
 */

const ALARM_NAME = 'soleup-reminder';
const MIN_INTERVAL_MINUTES = 5;
const BADGE_COLOR = '#FF8A5B';

// No periodic/polling cloud pull: a PULL only happens when it's actually useful
// — at startup, when the popup opens, and at link time. This avoids any wasted
// "nothing changed" request. PUSH still happens on every local change via
// storage.onChanged. A pure guest (never linked) makes zero cloud calls.

// ── helpers ─────────────────────────────────────────────────────────────────
function parseHM(hm: string): number {
  const [h, m] = hm.split(':').map(Number);
  return (h ?? 0) * 60 + (m ?? 0);
}

function withinWorkHours(settings: UserSettings, now = new Date()): boolean {
  const mins = now.getHours() * 60 + now.getMinutes();
  const start = parseHM(settings.workStart);
  const end = parseHM(settings.workEnd);
  // normal day (start < end) OR overnight shift (e.g. 22:00 → 06:00)
  if (start <= end) return mins >= start && mins < end;
  return mins >= start || mins < end;
}

/** Rough daily target: work-hour span / interval (Pro-aware cadence). */
function dailyTarget(settings: UserSettings, intervalMinutes: number): number {
  const span = parseHM(settings.workEnd) - parseHM(settings.workStart);
  const interval = Math.max(MIN_INTERVAL_MINUTES, intervalMinutes);
  return Math.max(1, Math.round(span / interval));
}

async function getSettings(): Promise<UserSettings> {
  try {
    return await guest.getSettings();
  } catch {
    return DEFAULT_SETTINGS;
  }
}

/**
 * Pro-aware cadence: non-Pro (incl. pure guest) is pinned to the free interval,
 * so a stale value can never drive the alarm or badge before the popup opens.
 */
async function getInterval(settings: UserSettings): Promise<number> {
  let pro = false;
  try {
    pro = await getProState();
  } catch {
    /* default non-Pro */
  }
  return effectiveIntervalMinutes(settings.intervalMinutes, pro);
}

/**
 * Smart timing is only active for Pro accounts that turned it on. A free/guest
 * account can never drive the smart path (mirrors cadence gating, gotcha #19),
 * so the classic fixed-interval behaviour stays byte-identical for free users.
 */
async function smartActive(settings: UserSettings): Promise<boolean> {
  if (!settings.smartTiming) return false;
  try {
    return await getProState();
  } catch {
    return false;
  }
}

// When smart timing is on the alarm becomes a frequent evaluation TICK rather
// than the reminder trigger itself; the decision is made by decide().
const SMART_TICK_MINUTES = 1; // chrome.alarms min period in production

/** Evaluate the smart-timing decision and fire a reminder if it's the moment. */
async function smartTick(settings: UserSettings): Promise<void> {
  if (!withinWorkHours(settings)) return; // quiet outside work hours, same as classic
  const interval = await getInterval(settings);
  const decision = await decide(settings, interval);
  console.log('[SoleUp] smartTick', { decision, now: new Date().toTimeString().slice(0, 5) });
  if (decision === 'fire') {
    await markBreakFired();
    await fireReminder();
  }
}

// ── badge ───────────────────────────────────────────────────────────────────
async function updateBadge(): Promise<void> {
  const settings = await getSettings();
  let sessions: Session[] = [];
  try {
    sessions = await guest.getSessions();
  } catch {
    /* empty */
  }
  const done = sessionsToday(sessions).filter((s) => s.completed).length;
  const target = dailyTarget(settings, await getInterval(settings));
  await chrome.action.setBadgeBackgroundColor({ color: BADGE_COLOR });
  await chrome.action.setBadgeText({ text: `${done}/${target}` });
}

// ── scheduling ──────────────────────────────────────────────────────────────
async function scheduleNext(): Promise<void> {
  const settings = await getSettings();
  const smart = await smartActive(settings);
  // Smart on → a frequent evaluation tick (decide() picks the real moment).
  // Smart off → the classic fixed-interval alarm (unchanged behaviour).
  const interval = Math.max(MIN_INTERVAL_MINUTES, await getInterval(settings));
  const period = smart ? SMART_TICK_MINUTES : interval;

  // idle detection only matters while smart timing is on
  if (smart) {
    try {
      chrome.idle.setDetectionInterval(IDLE_DETECTION_SECONDS);
    } catch {
      /* idle API unavailable — decide() degrades to the floor (interval) */
    }
  }

  await chrome.alarms.clear(ALARM_NAME);
  chrome.alarms.create(ALARM_NAME, { periodInMinutes: period, delayInMinutes: period });
  await ext.setNextReminderAt(Date.now() + interval * 60_000);
  console.log('[SoleUp] alarm scheduled', {
    smart,
    interval,
    tickPeriod: period,
    reminderMode: settings.reminderMode,
    notificationsEnabled: settings.notificationsEnabled,
    workStart: settings.workStart,
    workEnd: settings.workEnd,
  });
}

/**
 * Self-heal the reminder alarm: whenever the service worker wakes, recreate it if
 * Chrome dropped it (MV3 can lose alarms across restart/idle, and onStartup isn't
 * always fired — e.g. session restore on Windows), so a user never silently stops
 * getting reminders. No sync alarm: a cloud pull only happens on real triggers
 * (startup/popup/link), never on a timer.
 */
async function ensureAlarms(): Promise<void> {
  const reminder = await chrome.alarms.get(ALARM_NAME);
  if (!reminder) await scheduleNext();
  void seedSittingIfSmart();
}

/**
 * chrome.idle.onStateChanged only fires on CHANGES, so a freshly woken worker has
 * no current state. Seed the sitting stretch from the current state (if smart is
 * on) so debt starts accruing immediately instead of waiting for the next change.
 */
async function seedSittingIfSmart(): Promise<void> {
  try {
    const settings = await getSettings();
    if (!(await smartActive(settings))) return;
    chrome.idle.queryState(IDLE_DETECTION_SECONDS, (state) => {
      void onIdleState(state, settings);
    });
  } catch {
    /* idle API unavailable — decide() still honours the interval floor */
  }
}

// small auto-opened exercise window (reminderMode='window')
const WIN_W = 280;
const WIN_H = 360;
let reminderWindowId: number | null = null;

async function openReminderWindow(): Promise<void> {
  // if one is already open, focus it instead of stacking another
  if (reminderWindowId != null) {
    try {
      await chrome.windows.update(reminderWindowId, { focused: true });
      return;
    } catch {
      reminderWindowId = null; // it was closed
    }
  }

  // anchor top-right of the current display (small gap from the edges)
  let left = 100;
  let top = 80;
  try {
    const last = await chrome.windows.getLastFocused();
    const screenRight = (last.left ?? 0) + (last.width ?? 1280);
    left = Math.max(0, Math.round(screenRight - WIN_W - 24));
    top = Math.max(0, Math.round((last.top ?? 0) + 24));
  } catch {
    /* fall back to the default corner */
  }

  try {
    const win = await chrome.windows.create({
      url: chrome.runtime.getURL('src/popup/reminder.html'),
      type: 'popup',
      width: WIN_W,
      height: WIN_H,
      left,
      top,
      focused: true,
    });
    reminderWindowId = win.id ?? null;
    console.log('[SoleUp] reminder window opened', reminderWindowId);
  } catch (e) {
    console.warn('[SoleUp] reminder window failed:', e);
  }
}

async function fireReminder(): Promise<void> {
  const settings = await getSettings();
  console.log('[SoleUp] fireReminder', {
    notificationsEnabled: settings.notificationsEnabled,
    withinWorkHours: withinWorkHours(settings),
    reminderMode: settings.reminderMode,
    now: new Date().toTimeString().slice(0, 5),
  });
  if (!settings.notificationsEnabled) {
    console.log('[SoleUp] skipped: notifications disabled');
    return;
  }
  if (!withinWorkHours(settings)) {
    console.log('[SoleUp] skipped: outside work hours');
    return; // quiet outside work hours
  }

  if (settings.reminderMode === 'window') {
    void openReminderWindow();
    return;
  }

  // default: a gentle, silent notification — click it to open the popup
  chrome.notifications.create(
    `soleup-${Date.now()}`,
    {
      type: 'basic',
      iconUrl: chrome.runtime.getURL('public/icons/icon-128.png'),
      title: 'SoleUp',
      message: reminderMessage(),
      silent: true, // no sound by default
      priority: 0,
    },
    (id) => {
      if (chrome.runtime.lastError) {
        console.warn('[SoleUp] notification error:', chrome.runtime.lastError.message);
      } else {
        console.log('[SoleUp] notification created', id);
      }
    },
  );
}

// Pull the account down (single GET via pullData: sessions + world + settings +
// isPro), then reschedule. Runs at install/startup so a fresh install / second
// machine isn't empty and web changes reach the extension. Best-effort: falls
// back to whatever is stored locally.
async function refreshFromCloudThenSchedule(): Promise<void> {
  try {
    const { linked } = await getLinkState();
    if (linked) await pullData();
  } catch {
    /* offline / token issue — use local settings */
  }
  await scheduleNext();
  await updateBadge();
}

// ── events ──────────────────────────────────────────────────────────────────
console.log('[SoleUp] service worker loaded', new Date().toTimeString().slice(0, 8));

// Runs on EVERY worker wake-up (install, startup, alarm, message, storage change).
// Self-heals the reminder alarm so a user never silently stops getting reminders
// after a reboot — even when onStartup doesn't fire. The account link lives in
// chrome.storage and survives shutdown; only the user can disconnect it.
void ensureAlarms();
// one-time cleanup: drop the periodic sync alarm a previous build may have left
void chrome.alarms.clear('soleup-sync');

chrome.runtime.onInstalled.addListener(() => {
  console.log('[SoleUp] onInstalled → scheduling');
  void refreshFromCloudThenSchedule();
});

// Manual test hook: from the service-worker console run
//   chrome.runtime.sendMessage({ type: 'soleup-test-reminder' })
// to fire a reminder immediately instead of waiting for the interval.
chrome.runtime.onMessage.addListener((msg) => {
  if (msg?.type === 'soleup-test-reminder') {
    console.log('[SoleUp] manual test reminder');
    void fireReminder();
  }
});

chrome.runtime.onStartup.addListener(() => {
  void refreshFromCloudThenSchedule();
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name !== ALARM_NAME) return;
  void (async () => {
    const settings = await getSettings();
    // Smart on → evaluate real sitting and fire only at the right moment.
    // Smart off → classic behaviour: the interval alarm fires the reminder.
    if (await smartActive(settings)) await smartTick(settings);
    else await fireReminder();
  })();
});

// Smart timing: track active/idle/locked to measure REAL sitting (never content).
// chrome.idle.onStateChanged is an event registration, so it wakes the worker —
// no continuous polling, consistent with the "no wasted work" approach.
chrome.idle.onStateChanged.addListener((state) => {
  void (async () => {
    const settings = await getSettings();
    if (await smartActive(settings)) await onIdleState(state, settings);
  })();
});

chrome.notifications.onClicked.addListener(() => {
  void chrome.action.openPopup?.();
});

// forget the reminder window once it closes (so the next alarm opens a fresh one)
chrome.windows.onRemoved.addListener((id) => {
  if (id === reminderWindowId) reminderWindowId = null;
});

// Push local data to the cloud if the account is linked. Silent + best-effort:
// the popup surfaces the real status; a background failure must never disrupt.
async function syncIfLinked(): Promise<void> {
  try {
    const { linked } = await getLinkState();
    if (linked) await syncNow();
  } catch {
    /* token expired / offline — ignore; the popup will re-prompt on next open */
  }
}

// React to guest data changes: settings → reschedule + sync, sessions → badge + sync.
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== 'local') return;
  if (changes['soleup.guest.settings']) {
    void scheduleNext();
    void updateBadge();
    void syncIfLinked();
  }
  if (changes['soleup.guest.sessions']) {
    void updateBadge();
    void syncIfLinked(); // sync after each completed exercise / skip
  }
});
