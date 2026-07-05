import { createClient } from '@/lib/supabase/server';
import { createClient as createAdminClient } from '@supabase/supabase-js';
import { NextResponse, type NextRequest } from 'next/server';

/**
 * GDPR account deletion. Verifies the caller is signed in, then deletes the
 * auth user with the service-role key — the `on delete cascade` FKs in the
 * schema remove the user's rows in users/sessions/user_settings/worlds_state.
 * Finally signs the session out. Returns 503 in preview (no service-role key).
 */
export async function DELETE(_request: NextRequest) {
  const supabase = await createClient();
  if (!supabase) {
    return NextResponse.json({ error: 'Not available in preview.' }, { status: 503 });
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Not signed in.' }, { status: 401 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceKey) {
    return NextResponse.json({ error: 'Account deletion is not configured.' }, { status: 503 });
  }

  const admin = createAdminClient(url, serviceKey, { auth: { persistSession: false } });
  const { error } = await admin.auth.admin.deleteUser(user.id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  // clear the now-orphaned session cookies
  await supabase.auth.signOut();
  return NextResponse.json({ ok: true });
}
