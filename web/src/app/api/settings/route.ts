import { createClient } from '@/lib/supabase/server';
import { createClient as createSupabaseClient, type SupabaseClient } from '@supabase/supabase-js';
import { DEFAULT_SETTINGS, getWorld, isWorldUnlocked, type UserSettings } from '@soleup/shared';
import { NextResponse, type NextRequest } from 'next/server';

// CORS so the browser extension can GET its settings cross-origin with a Bearer.
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Authorization, Content-Type',
};
function corsJson(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: CORS });
}
export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

/** Bearer (extension) takes priority; else cookie client (web). */
async function resolveClient(
  request: NextRequest,
): Promise<{ supabase: SupabaseClient | null; preview: boolean }> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) return { supabase: null, preview: true };
  const auth = request.headers.get('authorization');
  const token = auth?.toLowerCase().startsWith('bearer ') ? auth.slice(7).trim() : null;
  if (token) {
    return {
      supabase: createSupabaseClient(url, anonKey, {
        global: { headers: { Authorization: `Bearer ${token}` } },
        auth: { persistSession: false, autoRefreshToken: false },
      }),
      preview: false,
    };
  }
  const cookieClient = await createClient();
  return { supabase: cookieClient, preview: !cookieClient };
}

/**
 * Returns the signed-in user's settings (extension pulls these after linking,
 * so cloud changes reach the extension). Bearer or cookie auth.
 */
export async function GET(request: NextRequest) {
  const { supabase, preview } = await resolveClient(request);
  if (preview) return corsJson({ settings: DEFAULT_SETTINGS, preview: true });
  if (!supabase) return corsJson({ error: 'Not configured.' }, 503);

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return corsJson({ error: 'Not signed in.' }, 401);

  const [settingsRes, profileRes] = await Promise.all([
    supabase.from('user_settings').select('*').eq('user_id', user.id).single(),
    supabase
      .from('users')
      .select('subscription_status, premium_expires_at')
      .eq('id', user.id)
      .single(),
  ]);
  const data = settingsRes.data;

  const settings: UserSettings = data
    ? {
        intervalMinutes: data.interval_minutes,
        sessionSeconds: data.session_seconds,
        workStart: data.work_start,
        workEnd: data.work_end,
        notificationsEnabled: Boolean(data.notifications_enabled),
        activeWorld: data.active_world,
        reminderMode: data.reminder_mode === 'window' ? 'window' : 'notification',
        smartTiming: Boolean(data.smart_timing),
        smartSensitivity: normaliseSensitivity(data.smart_sensitivity),
      }
    : DEFAULT_SETTINGS;

  // The extension uses this to gate cadence/duration in its ⚙ panel, matching
  // the web. Same rule as lib/pro.ts: status 'pro' AND (lifetime OR not expired).
  const p = profileRes.data;
  const isPro =
    p?.subscription_status === 'pro' &&
    (p.premium_expires_at == null || new Date(p.premium_expires_at) > new Date());

  return corsJson({ settings, isPro });
}

/**
 * Persists the signed-in user's protocol settings (and, optionally, the
 * disclaimer acceptance) to Supabase. RLS ensures a user can only touch their
 * own rows. In preview (no Supabase env) it returns ok so the UI still works.
 */
export async function POST(request: NextRequest) {
  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ ok: true, preview: true });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }

  const body = ((await request.json().catch(() => ({}))) ?? {}) as {
    settings?: Partial<UserSettings>;
    disclaimerAccepted?: boolean;
  };

  // ── settings (clamped to sane ranges so a crafted request can't store junk) ──
  if (body.settings) {
    const s = body.settings;
    const update: Record<string, unknown> = {};

    // Pro status — needed to gate cadence/duration AND Pro-only worlds.
    const { data: profile } = await supabase
      .from('users')
      .select('subscription_status, premium_expires_at')
      .eq('id', user.id)
      .single();
    const pro =
      profile?.subscription_status === 'pro' &&
      (profile.premium_expires_at == null || new Date(profile.premium_expires_at) > new Date());

    // FREE: work hours, notifications, reminder style.
    if (typeof s.workStart === 'string') update.work_start = s.workStart;
    if (typeof s.workEnd === 'string') update.work_end = s.workEnd;
    if (s.notificationsEnabled != null) update.notifications_enabled = !!s.notificationsEnabled;
    if (s.reminderMode === 'notification' || s.reminderMode === 'window')
      update.reminder_mode = s.reminderMode;

    // active world — only if the user can actually access it (Aquarium is free;
    // garden/anthill/hive are Pro-only). Enforced server-side so a crafted
    // request can't switch a free user into a Pro world.
    if (typeof s.activeWorld === 'string' && isWorldUnlocked(getWorld(s.activeWorld), pro)) {
      update.active_world = s.activeWorld;
    }

    // PRO: cadence (interval) + session length + smart timing. Enforced
    // server-side so a crafted request can't bypass the UI lock.
    if (pro) {
      if (s.intervalMinutes != null) update.interval_minutes = clamp(s.intervalMinutes, 5, 120);
      if (s.sessionSeconds != null) update.session_seconds = clamp(s.sessionSeconds, 30, 120);
      if (s.smartTiming != null) update.smart_timing = !!s.smartTiming;
      if (s.smartSensitivity != null)
        update.smart_sensitivity = normaliseSensitivity(s.smartSensitivity);
    }

    if (Object.keys(update).length > 0) {
      const { error } = await supabase
        .from('user_settings')
        .upsert({ user_id: user.id, ...update }, { onConflict: 'user_id' });
      if (error) return NextResponse.json({ error: error.message }, { status: 400 });
    }
  }

  // ── disclaimer acceptance (onboarding) ──
  if (body.disclaimerAccepted) {
    const { error } = await supabase
      .from('users')
      .update({ disclaimer_accepted: true })
      .eq('id', user.id);
    if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}

function clamp(n: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(n)));
}

function normaliseSensitivity(v: unknown): 'gentle' | 'standard' | 'strict' {
  return v === 'gentle' || v === 'strict' ? v : 'standard';
}
