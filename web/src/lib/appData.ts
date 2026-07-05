import {
  DEFAULT_SETTINGS,
  DEFAULT_WORLD_STATE,
  totalCompleted as countCompleted,
  type Session,
  type UserProfile,
  type UserSettings,
  type WorldState,
} from '@soleup/shared';
import { createClient } from './supabase/server';
import { demoProfile, demoSessions } from './demo';

/**
 * Server-side data layer. With Supabase configured it reads the signed-in
 * user's rows; without it, it returns illustrative demo data so the app
 * renders in preview. The page components don't care which path is used.
 */
export interface AppData {
  profile: UserProfile;
  /** Recent sessions (windowed) — enough for the dashboard and stats views. */
  sessions: Session[];
  settings: UserSettings;
  worldState: WorldState;
  /**
   * Completed-session count for the ACTIVE world, used for unlock thresholds.
   * Counted with a cheap exact COUNT filtered by `world`, so each world has its
   * OWN collection progress (exercises count toward whichever world was active
   * when they were completed). Stays correct even though `sessions` is windowed.
   */
  totalCompleted: number;
  /** Lifetime completed count across ALL worlds (for global stats). */
  totalCompletedAllWorlds: number;
  /** true when showing demo/preview data (no backend) */
  isDemo: boolean;
}

export async function getAppData(): Promise<AppData> {
  const supabase = await createClient();
  if (!supabase) {
    const demo = demoSessions();
    return {
      profile: demoProfile,
      sessions: demo,
      settings: DEFAULT_SETTINGS,
      worldState: DEFAULT_WORLD_STATE,
      totalCompleted: countCompleted(demo),
      totalCompletedAllWorlds: countCompleted(demo),
      isDemo: true,
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    // middleware should have redirected; fall back to demo defensively
    const demo = demoSessions();
    return {
      profile: demoProfile,
      sessions: demo,
      settings: DEFAULT_SETTINGS,
      worldState: DEFAULT_WORLD_STATE,
      totalCompleted: countCompleted(demo),
      totalCompletedAllWorlds: countCompleted(demo),
      isDemo: true,
    };
  }

  // Cap how much history we pull. Stats (Pro) reach back at most a year, and the
  // dashboard only needs the current week — so a 400-day window plus a hard row
  // cap covers every view without streaming a power user's entire history on
  // every navigation. `total` for unlocks is counted separately (cheap) so the
  // window never undercounts lifetime progress.
  const windowStart = new Date();
  windowStart.setDate(windowStart.getDate() - 400);

  const [profileRes, sessionsRes, settingsRes, worldRes, totalRes] = await Promise.all([
    supabase.from('users').select('*').eq('id', user.id).single(),
    supabase
      .from('sessions')
      .select('*')
      .eq('user_id', user.id)
      .gte('created_at', windowStart.toISOString())
      .order('created_at', { ascending: false })
      .limit(2000),
    supabase.from('user_settings').select('*').eq('user_id', user.id).single(),
    supabase.from('worlds_state').select('*').eq('user_id', user.id),
    supabase
      .from('sessions')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('completed', true),
  ]);

  const profile: UserProfile = profileRes.data
    ? mapProfile(profileRes.data)
    : { ...demoProfile, id: user.id, email: user.email ?? '' };

  const sessions: Session[] = (sessionsRes.data ?? []).map(mapSession);
  const settings: UserSettings = settingsRes.data
    ? mapSettings(settingsRes.data)
    : DEFAULT_SETTINGS;
  const active = worldRes.data?.find((w) => w.world === settings.activeWorld);
  const worldState: WorldState = active ? mapWorld(active) : DEFAULT_WORLD_STATE;

  // Lifetime completed count across ALL worlds (cheap COUNT). Fall back to the
  // windowed sessions if the count query returned nothing (RLS edge / preview).
  const totalAll = totalRes.count ?? countCompleted(sessions);

  // Per-world completed count — drives the ACTIVE world's unlock thresholds, so
  // each world has independent collection progress. A separate cheap COUNT
  // filtered by `world`. Older sessions may have a NULL world → treated as the
  // default 'aquarium' to keep historical aquarium progress intact.
  let worldTotal: number;
  if (settings.activeWorld === 'aquarium') {
    // count rows whose world is 'aquarium' OR NULL (legacy rows predate `world`)
    const { count } = await supabase
      .from('sessions')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('completed', true)
      .or('world.eq.aquarium,world.is.null');
    worldTotal = count ?? totalAll;
  } else {
    const { count } = await supabase
      .from('sessions')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .eq('completed', true)
      .eq('world', settings.activeWorld);
    worldTotal = count ?? 0;
  }

  return {
    profile,
    sessions,
    settings,
    worldState,
    totalCompleted: worldTotal,
    totalCompletedAllWorlds: totalAll,
    isDemo: false,
  };
}

// ── row mappers (snake_case DB → camelCase domain) ──────────────────────────
type Row = Record<string, unknown>;
function mapProfile(r: Row): UserProfile {
  return {
    id: r.id as string,
    email: r.email as string,
    name: (r.name as string | null) ?? null,
    subscriptionStatus: r.subscription_status as UserProfile['subscriptionStatus'],
    premiumExpiresAt: (r.premium_expires_at as string | null) ?? null,
    disclaimerAccepted: Boolean(r.disclaimer_accepted),
    createdAt: r.created_at as string,
  };
}
function mapSession(r: Row): Session {
  return {
    id: r.id as string,
    userId: (r.user_id as string | null) ?? null,
    durationSec: r.duration as number,
    completed: Boolean(r.completed),
    world: r.world as Session['world'],
    createdAt: r.created_at as string,
  };
}
function mapSettings(r: Row): UserSettings {
  return {
    intervalMinutes: r.interval_minutes as number,
    sessionSeconds: r.session_seconds as number,
    workStart: r.work_start as string,
    workEnd: r.work_end as string,
    notificationsEnabled: Boolean(r.notifications_enabled),
    activeWorld: r.active_world as UserSettings['activeWorld'],
    reminderMode:
      r.reminder_mode === 'window' ? 'window' : 'notification',
  };
}
function mapWorld(r: Row): WorldState {
  return {
    world: r.world as WorldState['world'],
    clarity: r.clarity as number,
    inhabitants: (r.inhabitants as string[]) ?? [],
    name: (r.name as string | null) ?? null,
    nicknames: (r.nicknames as Record<string, string>) ?? {},
    showInTank: (r.show_in_tank as Record<string, boolean>) ?? {},
    activeTheme: (r.active_theme as string | null) ?? null,
  };
}
