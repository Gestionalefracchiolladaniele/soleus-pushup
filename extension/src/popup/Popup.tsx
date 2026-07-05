import {
  AquariumView,
  clarityFromSessions,
  daysAgo,
  DEFAULT_SETTINGS,
  doneMessage,
  effectiveIntervalMinutes,
  EXERCISE_INSTRUCTION,
  getTheme,
  getWorld,
  sessionsInRange,
  skipMessage,
  themeInhabitants,
  useExerciseTimer,
  type UserSettings,
} from '@soleup/shared';
import { useEffect, useMemo, useRef, useState } from 'react';
import { guest } from '../storage';
import {
  connectAccount,
  disconnect,
  getLinkState,
  getProState,
  type LinkState,
} from '../sync';
import { isInMeeting, setMeeting } from '../background/smartTiming';

/**
 * 0-click exercise moment. Opens → countdown 3·2·1 → guided timer →
 * aquarium cleans top-down + reps → auto "Done" → benefit message → auto-close.
 * Only interaction = a small "Skip". No sound.
 */
export function Popup() {
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [total, setTotal] = useState(0);
  const [activeTheme, setActiveTheme] = useState<string | null>(null);
  const [restClarity, setRestClarity] = useState(0.6);
  const [outcome, setOutcome] = useState<{ kind: 'done' | 'skip'; message: string } | null>(null);
  const [ready, setReady] = useState(false);
  const [link, setLink] = useState<LinkState>({ linked: false });
  const [linking, setLinking] = useState(false);
  const [linkNote, setLinkNote] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [isPro, setIsPro] = useState(false);
  const [meeting, setMeetingState] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reducedMotion =
    typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // load settings + completed total up front
  useEffect(() => {
    let active = true;
    (async () => {
      // Each read is independent + falls back on failure: a single rejecting
      // promise must NEVER block setReady(true), or the timer never auto-starts
      // and the popup looks "dead" when you click the toolbar icon.
      const [s, sessions, worldState, linkState, pro] = await Promise.all([
        guest.getSettings().catch(() => DEFAULT_SETTINGS),
        guest.getSessions().catch(() => []),
        guest.getWorldState().catch(() => ({ activeTheme: null }) as Awaited<ReturnType<typeof guest.getWorldState>>),
        getLinkState().catch(() => ({ linked: false }) as LinkState),
        getProState().catch(() => false),
      ]);
      if (!active) return;
      // Non-Pro cadence is pinned to the free value. If a stale interval is
      // sitting in storage (e.g. a 5 left from earlier testing), correct it now
      // so the popup, badge and reminders all agree — then persist so the
      // background reschedules via storage.onChanged.
      const fixedInterval = effectiveIntervalMinutes(s.intervalMinutes, pro);
      const normalised =
        fixedInterval === s.intervalMinutes ? s : { ...s, intervalMinutes: fixedInterval };
      if (normalised !== s) void guest.setSettings(normalised).catch(() => {});
      setSettings(normalised);
      setActiveTheme(worldState.activeTheme ?? null);
      setTotal(sessions.filter((x) => x.completed).length);
      // resting clarity from recent consistency (60/40 pro-positive weighting),
      // same formula as the web — last 14 days
      const now = new Date();
      setRestClarity(clarityFromSessions(sessionsInRange(sessions, daysAgo(14, now), now)));
      setLink(linkState);
      setIsPro(pro);
      void isInMeeting().then((m) => active && setMeetingState(m)).catch(() => {});
      setReady(true);
    })();
    return () => {
      active = false;
    };
  }, []);

  const onComplete = async () => {
    await guest.addSession({
      userId: null,
      durationSec: settings.sessionSeconds,
      completed: true,
      world: settings.activeWorld,
    });
    setOutcome({ kind: 'done', message: doneMessage() });
    closeTimer.current = setTimeout(() => window.close(), 2600);
  };

  const onSkip = async () => {
    await guest.addSession({
      userId: null,
      durationSec: settings.sessionSeconds,
      completed: false,
      world: settings.activeWorld,
    });
    setOutcome({ kind: 'skip', message: skipMessage() });
    closeTimer.current = setTimeout(() => window.close(), 1800);
  };

  const onConnect = async () => {
    setLinking(true);
    setLinkNote(null);
    try {
      const { syncedSessions, email } = await connectAccount();
      setLink({ linked: true, email });
      setLinkNote(syncedSessions > 0 ? `Synced ${syncedSessions} sessions ✓` : 'Account linked ✓');
    } catch (e) {
      setLinkNote(e instanceof Error ? e.message : 'Could not connect.');
    } finally {
      setLinking(false);
    }
  };

  const onDisconnect = async () => {
    await disconnect();
    setLink({ linked: false });
    setLinkNote(null);
  };

  // persist a settings change locally → the background reschedules via storage.onChanged
  const saveSetting = async (patch: Partial<UserSettings>) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    await guest.setSettings(next);
  };

  const toggleMeeting = async (on: boolean) => {
    setMeetingState(on);
    await setMeeting(on);
  };

  const timer = useExerciseTimer({
    sessionSeconds: settings.sessionSeconds,
    // don't auto-start the exercise while the settings panel is open
    autoStart: ready && !outcome && !showSettings,
    onComplete,
    onSkip,
  });

  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current);
    },
    [],
  );

  const world = getWorld(settings.activeWorld);
  const theme = getTheme(world, activeTheme);
  const inhabitants = useMemo(
    // base roster (recoloured by the biome) + this biome's unlocked exclusives
    () => themeInhabitants(world, theme.id, total),
    [world, theme.id, total],
  );

  // outcome clarity: done = crystal clear, skip = a touch below the resting
  // level (pro-positive: small dip), idle = resting clarity from recent history
  const clarity =
    outcome?.kind === 'done'
      ? 1
      : outcome?.kind === 'skip'
        ? Math.max(0.4, restClarity - 0.1)
        : restClarity;
  const progress = outcome?.kind === 'done' ? 1 : timer.progress;
  const mode = total % 4 === 3 ? 'feed' : 'clean'; // anti-boredom variety

  if (showSettings) {
    return (
      <div className="su-popup">
        <div className="su-settings-head">
          <span className="su-settings-title">Settings</span>
          <button
            className="su-gear"
            onClick={() => setShowSettings(false)}
            type="button"
            aria-label="Close settings"
          >
            ✕
          </button>
        </div>

        <label className="su-set-field">
          <span>Reminder style</span>
          <select
            value={settings.reminderMode}
            onChange={(e) =>
              void saveSetting({ reminderMode: e.target.value as UserSettings['reminderMode'] })
            }
          >
            <option value="notification">Notification (click to start)</option>
            <option value="window">Open window automatically</option>
          </select>
        </label>

        <label className="su-set-field">
          <span>Remind every (min){!isPro && ' · Pro'}</span>
          <input
            type="number"
            min={5}
            max={120}
            // non-Pro always shows the fixed free cadence (field is locked)
            value={effectiveIntervalMinutes(settings.intervalMinutes, isPro)}
            disabled={!isPro}
            title={isPro ? undefined : 'Custom cadence is a Pro feature'}
            onChange={(e) =>
              void saveSetting({ intervalMinutes: Math.max(5, Math.min(120, +e.target.value)) })
            }
          />
        </label>

        <label className="su-set-check">
          <input
            type="checkbox"
            checked={!!settings.smartTiming && isPro}
            disabled={!isPro}
            title={isPro ? undefined : 'Smart timing is a Pro feature'}
            onChange={(e) => void saveSetting({ smartTiming: e.target.checked })}
          />
          Smart timing{!isPro && ' · Pro'}
        </label>

        {settings.smartTiming && isPro && (
          <>
            <label className="su-set-field">
              <span>How eager</span>
              <select
                value={settings.smartSensitivity ?? 'standard'}
                onChange={(e) =>
                  void saveSetting({
                    smartSensitivity: e.target.value as UserSettings['smartSensitivity'],
                  })
                }
              >
                <option value="gentle">Gentle — fewer nudges</option>
                <option value="standard">Standard</option>
                <option value="strict">Strict — more nudges</option>
              </select>
            </label>
            <label className="su-set-check">
              <input
                type="checkbox"
                checked={meeting}
                onChange={(e) => void toggleMeeting(e.target.checked)}
              />
              I&apos;m in a call — pause nudges
            </label>
            <p className="su-set-note">
              Reminds you when you&apos;ve really been sitting — reads only whether you&apos;re
              active, never what you look at. Never more than ~{settings.intervalMinutes} min apart.
            </p>
          </>
        )}

        <div className="su-set-row">
          <label className="su-set-field">
            <span>Work start</span>
            <input
              type="time"
              value={settings.workStart}
              onChange={(e) => void saveSetting({ workStart: e.target.value })}
            />
          </label>
          <label className="su-set-field">
            <span>Work end</span>
            <input
              type="time"
              value={settings.workEnd}
              onChange={(e) => void saveSetting({ workEnd: e.target.value })}
            />
          </label>
        </div>

        <label className="su-set-check">
          <input
            type="checkbox"
            checked={settings.notificationsEnabled}
            onChange={(e) => void saveSetting({ notificationsEnabled: e.target.checked })}
          />
          Silent notifications
        </label>

        <p className="su-set-note">Saved automatically · synced when your account is linked.</p>
      </div>
    );
  }

  return (
    <div className="su-popup">
      <button
        className="su-gear su-gear--float"
        onClick={() => setShowSettings(true)}
        type="button"
        aria-label="Settings"
      >
        ⚙
      </button>
      <div className="su-tank">
        <AquariumView
          worldType={settings.activeWorld}
          theme={theme}
          clarity={clarity}
          inhabitants={inhabitants}
          mode={mode}
          progress={progress}
          // session running (countdown/active) → water starts murky, clears
          // top→down with the timer; no jump from the resting clarity
          sessionActive={!outcome && (timer.phase === 'countdown' || timer.phase === 'active')}
          size="popup"
          reducedMotion={reducedMotion}
        />
        {timer.phase === 'countdown' && (
          <div className="su-countdown" key={timer.countdown}>
            {timer.countdown}
          </div>
        )}
        {outcome?.kind === 'done' && <div className="su-celebrate" aria-hidden="true" />}
      </div>

      {/* status line */}
      {outcome ? (
        <p className={`su-message su-message--${outcome.kind}`}>{outcome.message}</p>
      ) : timer.phase === 'active' ? (
        <div className="su-active">
          <p className="su-instruction">{EXERCISE_INSTRUCTION}</p>
          <div className="su-stats">
            <span className="su-reps">
              {timer.reps}/{timer.totalReps}
            </span>
            <span className="su-time">{timer.secondsLeft}s</span>
          </div>
        </div>
      ) : (
        <p className="su-instruction su-instruction--ready">Get ready — lift your heels.</p>
      )}

      {/* the only interaction: a small, discreet Skip */}
      {!outcome && (
        <button className="su-skip" onClick={timer.skip} type="button">
          Skip
        </button>
      )}

      {/* account link — discreet footer, shown once the exercise is over (or idle)
          so it never competes with the 0-click moment */}
      {(outcome || timer.phase === 'idle') && (
        <div className="su-link">
          {linkNote && <span className="su-link-note">{linkNote}</span>}
          {link.linked ? (
            <button className="su-link-btn" onClick={onDisconnect} type="button">
              {link.email ? `Linked: ${link.email}` : 'Linked'} · Disconnect
            </button>
          ) : (
            <button
              className="su-link-btn"
              onClick={onConnect}
              disabled={linking}
              type="button"
            >
              {linking ? 'Connecting…' : 'Connect account to sync'}
            </button>
          )}
        </div>
      )}
    </div>
  );
}
