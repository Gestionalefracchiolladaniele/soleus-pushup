import { createClient } from '@/lib/supabase/server';
import type { WorldType } from '@soleup/shared';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Persists the user's customisation of a world: its name, per-inhabitant
 * nicknames, and which inhabitants show their name in the tank. RLS scopes the
 * write to the caller. Upserts the worlds_state row for (user, world).
 */
export async function POST(request: NextRequest) {
  const supabase = await createClient();
  if (!supabase) return NextResponse.json({ ok: true, preview: true });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });

  const body = ((await request.json().catch(() => ({}))) ?? {}) as {
    world?: WorldType;
    name?: string | null;
    nicknames?: Record<string, string>;
    showInTank?: Record<string, boolean>;
    activeTheme?: string | null;
  };
  const world = body.world ?? 'aquarium';

  const update: Record<string, unknown> = { user_id: user.id, world };
  if (body.name !== undefined) update.name = body.name?.trim() || null;
  if (body.nicknames) update.nicknames = sanitizeNames(body.nicknames);
  if (body.showInTank) update.show_in_tank = body.showInTank;
  if (body.activeTheme !== undefined) update.active_theme = body.activeTheme || null;

  const { error } = await supabase
    .from('worlds_state')
    .upsert(update, { onConflict: 'user_id,world' });
  if (error) return NextResponse.json({ error: error.message }, { status: 400 });

  return NextResponse.json({ ok: true });
}

/** Trim + cap nickname length so a crafted request can't store junk. */
function sanitizeNames(map: Record<string, string>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [id, name] of Object.entries(map)) {
    const v = String(name).trim().slice(0, 24);
    if (v) out[id] = v;
  }
  return out;
}
