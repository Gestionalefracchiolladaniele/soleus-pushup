import { createClient as createSupabaseClient } from '@supabase/supabase-js';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * Token refresh for the extension. The extension can't run a Supabase client of
 * its own (no anon key bundled), so it sends its stored refresh_token here and
 * we exchange it server-side for a fresh access/refresh pair. Cross-origin →
 * permissive CORS, same as /api/sessions/sync.
 */
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
};

function json(body: unknown, status = 200) {
  return NextResponse.json(body, { status, headers: CORS });
}

export function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: CORS });
}

export async function POST(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) {
    return json({ error: 'Not configured.' }, 503);
  }

  const { refreshToken } = (await request.json().catch(() => ({}))) as {
    refreshToken?: string;
  };
  if (!refreshToken) {
    return json({ error: 'Missing refresh token.' }, 400);
  }

  const supabase = createSupabaseClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data, error } = await supabase.auth.refreshSession({ refresh_token: refreshToken });
  if (error || !data.session) {
    return json({ error: 'Refresh failed.' }, 401);
  }

  return json({
    accessToken: data.session.access_token,
    refreshToken: data.session.refresh_token,
    expiresAt: data.session.expires_at ?? null,
  });
}
