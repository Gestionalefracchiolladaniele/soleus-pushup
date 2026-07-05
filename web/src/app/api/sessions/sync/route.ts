import { createClient } from '@/lib/supabase/server';
import { createClient as createSupabaseClient, type SupabaseClient } from '@supabase/supabase-js';
import {
  DEFAULT_SETTINGS,
  getWorld,
  isWorldUnlocked,
  type GuestExport,
  type Session,
  type UserSettings,
  type WorldState,
} from '@soleup/shared';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Guest → cloud sync. The extension (or web guest) collects local data via
 * guestStore.exportAll() and POSTs it here once the account is linked. We:
 *   - insert the guest sessions under the signed-in user (dedup on id, so a
 *     repeated sync is idempotent),
 *   - upsert settings and the active world state.
 * RLS keeps every write scoped to the caller's own user_id.
 *
 * Auth: a `Authorization: Bearer <access_token>` header (the browser extension,
 * cross-origin) OR the session cookies (web guest, same-origin). The Bearer
 * path builds an anon client carrying the user's JWT so RLS still applies.
 */
const MAX_SESSIONS = 5000; // guard against an oversized payload

// The extension calls this cross-origin (chrome-extension://…) with a Bearer
// token — no cookies — so a permissive CORS header is safe here.
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, Content-Type',
};

const PULL_LIMIT = 2000; // recent history is enough for badge + aquarium

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: CORS });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

/**
 * Pull the account's data DOWN to the extension. Sync was push-only, so a fresh
 * install / second machine started empty (no sessions, no fish) even when linked
 * — looking like "it took the email but not the account". This returns recent
 * sessions + the active world so the extension can merge them into its local
 * guest store. Bearer or cookie auth.
 */
export async function GET(request: NextRequest) {
  const { supabase, preview } = await resolveClient(request);
  if (preview) return json({ preview: true });
  if (!supabase) return json({ error: 'Not configured.' }, 503);

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return json({ error: 'Not signed in.' }, 401);

  // One round-trip carries everything the extension needs: sessions + world +
  // settings + Pro status. This lets the extension do a single daily GET instead
  // of separate /api/settings and /api/sessions/sync calls (lower cost).
  const [sessionsRes, settingsRes, worldRes, profileRes] = await Promise.all([
    supabase
      .from('sessions')
      .select('id, user_id, duration, completed, world, created_at')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false })
      .limit(PULL_LIMIT),
    supabase.from('user_settings').select('*').eq('user_id', user.id).maybeSingle(),
    supabase.from('worlds_state').select('*').eq('user_id', user.id),
    supabase
      .from('users')
      .select('subscription_status, premium_expires_at')
      .eq('id', user.id)
      .maybeSingle(),
  ]);

  const sessions = (sessionsRes.data ?? []).map((r) => ({
    id: r.id as string,
    userId: (r.user_id as string | null) ?? null,
    durationSec: r.duration as number,
    completed: Boolean(r.completed),
    world: r.world as Session['world'],
    createdAt: r.created_at as string,
  }));

  const sd = settingsRes.data;
  const settings: UserSettings = sd
    ? {
        intervalMinutes: sd.interval_minutes,
        sessionSeconds: sd.session_seconds,
        workStart: sd.work_start,
        workEnd: sd.work_end,
        notificationsEnabled: Boolean(sd.notifications_enabled),
        activeWorld: sd.active_world,
        reminderMode: sd.reminder_mode === 'window' ? 'window' : 'notification',
        smartTiming: Boolean(sd.smart_timing),
        smartSensitivity: normaliseSensitivity(sd.smart_sensitivity),
      }
    : DEFAULT_SETTINGS;

  // Same Pro rule as lib/pro.ts: status 'pro' AND (lifetime OR not expired).
  const p = profileRes.data;
  const isPro =
    p?.subscription_status === 'pro' &&
    (p.premium_expires_at == null || new Date(p.premium_expires_at) > new Date());

  const activeWorld = settings.activeWorld ?? 'aquarium';
  const active = worldRes.data?.find((w) => w.world === activeWorld) ?? worldRes.data?.[0];
  const worldState = active
    ? {
        world: active.world,
        clarity: typeof active.clarity === 'number' ? active.clarity : 0.5,
        inhabitants: Array.isArray(active.inhabitants) ? active.inhabitants : [],
        name: active.name ?? null,
        nicknames: active.nicknames ?? {},
        showInTank: active.show_in_tank ?? {},
        activeTheme: active.active_theme ?? null,
      }
    : null;

  return json({ sessions, worldState, settings, isPro });
}

export async function POST(request: NextRequest) {
  const { supabase, preview } = await resolveClient(request);
  if (preview) {
    return json({ ok: true, preview: true });
  }
  if (!supabase) {
    return json({ error: 'Not configured.' }, 503);
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return json({ error: 'Not signed in.' }, 401);
  }

  // tolerate an empty/invalid body instead of throwing (Unexpected end of JSON)
  const body = ((await request.json().catch(() => ({}))) ?? {}) as Partial<GuestExport>;
  let synced = 0;

  // ── sessions (idempotent: upsert on the client-generated id) ──
  if (Array.isArray(body.sessions) && body.sessions.length > 0) {
    const rows = body.sessions.slice(0, MAX_SESSIONS).map((s: Session) => ({
      id: s.id,
      user_id: user.id,
      duration: clampInt(s.durationSec, 1, 600),
      completed: !!s.completed,
      world: typeof s.world === 'string' ? s.world : 'aquarium',
      created_at: isIso(s.createdAt) ? s.createdAt : new Date().toISOString(),
    }));
    const { error, count } = await supabase
      .from('sessions')
      .upsert(rows, { onConflict: 'id', ignoreDuplicates: true, count: 'exact' });
    if (error) return json({ error: error.message }, 400);
    synced = count ?? rows.length;
  }

  // ── settings ──
  // Cadence (interval) + session length are Pro-only — same rule as POST
  // /api/settings. Without this gate a free/guest extension could push a custom
  // (or stale, e.g. 5) interval and overwrite the DB, breaking "free = fixed 45".
  if (body.settings) {
    const s = body.settings as UserSettings;

    const { data: profile } = await supabase
      .from('users')
      .select('subscription_status, premium_expires_at')
      .eq('id', user.id)
      .single();
    const pro =
      profile?.subscription_status === 'pro' &&
      (profile.premium_expires_at == null || new Date(profile.premium_expires_at) > new Date());

    const update: Record<string, unknown> = {
      user_id: user.id,
      // FREE: work hours, notifications, reminder style.
      work_start: s.workStart,
      work_end: s.workEnd,
      notifications_enabled: !!s.notificationsEnabled,
      reminder_mode: s.reminderMode === 'window' ? 'window' : 'notification',
    };
    // active world — only if the user can access it (Aquarium free; others Pro).
    // A guest/free extension must not push itself into a Pro world.
    if (typeof s.activeWorld === 'string' && isWorldUnlocked(getWorld(s.activeWorld), pro)) {
      update.active_world = s.activeWorld;
    }
    // PRO only: cadence + session length + smart timing.
    if (pro) {
      update.interval_minutes = clampInt(s.intervalMinutes, 5, 120);
      update.session_seconds = clampInt(s.sessionSeconds, 30, 120);
      update.smart_timing = !!s.smartTiming;
      update.smart_sensitivity = normaliseSensitivity(s.smartSensitivity);
    }

    const { error } = await supabase
      .from('user_settings')
      .upsert(update, { onConflict: 'user_id' });
    if (error) return json({ error: error.message }, 400);
  }

  // ── world state ──
  // The extension only owns progress (clarity + unlocked inhabitants). It must
  // NOT touch name / nicknames / show_in_tank — those are set on the web and a
  // blind upsert here would wipe them. So: update the progress columns if the
  // row exists, and only insert a fresh row (with defaults) when there's none.
  if (body.worldState) {
    const w = body.worldState as WorldState;
    const progress = {
      clarity: typeof w.clarity === 'number' ? w.clarity : 0.5,
      inhabitants: Array.isArray(w.inhabitants) ? w.inhabitants : [],
    };

    const { data: existing } = await supabase
      .from('worlds_state')
      .select('user_id')
      .eq('user_id', user.id)
      .eq('world', w.world)
      .maybeSingle();

    const { error } = existing
      ? await supabase
          .from('worlds_state')
          .update(progress)
          .eq('user_id', user.id)
          .eq('world', w.world)
      : await supabase
          .from('worlds_state')
          .insert({ user_id: user.id, world: w.world, name: w.name ?? null, ...progress });
    if (error) return json({ error: error.message }, 400);
  }

  return json({ ok: true, syncedSessions: synced });
}

/**
 * Pick the auth source. A Bearer token (extension, cross-origin) takes priority;
 * the anon client carries it as the user JWT so RLS applies. Otherwise fall back
 * to the cookie-bound server client (web, same-origin).
 */
async function resolveClient(
  request: NextRequest,
): Promise<{ supabase: SupabaseClient | null; preview: boolean }> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return { supabase: null, preview: true };

  const auth = request.headers.get('authorization');
  const token = auth?.toLowerCase().startsWith('bearer ') ? auth.slice(7).trim() : null;
  if (token) {
    const client = createSupabaseClient(url, anonKey, {
      global: { headers: { Authorization: `Bearer ${token}` } },
      auth: { persistSession: false, autoRefreshToken: false },
    });
    return { supabase: client, preview: false };
  }

  const cookieClient = await createClient();
  return { supabase: cookieClient, preview: !cookieClient };
}

function clampInt(n: number, min: number, max: number): number {
  if (typeof n !== 'number' || Number.isNaN(n)) return min;
  return Math.max(min, Math.min(max, Math.round(n)));
}

function isIso(v: unknown): v is string {
  return typeof v === 'string' && !Number.isNaN(Date.parse(v));
}

function normaliseSensitivity(v: unknown): 'gentle' | 'standard' | 'strict' {
  return v === 'gentle' || v === 'strict' ? v : 'standard';
}
