import type { Session, UserSettings, WorldState } from '@soleup/shared';
import { guest } from './storage';

/**
 * Account link + cloud sync for the extension.
 *
 * The extension has no Supabase client of its own. To link an account it opens
 * the web app's /auth/extension bridge inside chrome.identity.launchWebAuthFlow;
 * the bridge redirects back to https://<extension-id>.chromiumapp.org/ with the
 * Supabase tokens in the URL fragment. We store them and use the access_token as
 * a Bearer credential when POSTing the local guest data to /api/sessions/sync.
 *
 * WEB_APP_URL: localhost for dev. Change to the production origin before launch
 * (and add it to host_permissions in manifest.json).
 */
const WEB_APP_URL = 'http://localhost:3000';

const TOKEN_KEYS = {
  accessToken: 'soleup.ext.accessToken',
  refreshToken: 'soleup.ext.refreshToken',
  expiresAt: 'soleup.ext.expiresAt',
  email: 'soleup.ext.linkedEmail',
  isPro: 'soleup.ext.isPro',
  // Whether we've pulled the account's real settings down at least once. Until
  // then the extension's local settings are just guest DEFAULTS that were never
  // synced — pushing them would OVERWRITE what the user set on the web (e.g. work
  // hours reset to 09:00–18:00 after logout/login, the gotcha #19 family of bug).
  // So: don't push settings before the first successful pull. Sessions still push.
  settingsHydrated: 'soleup.ext.settingsHydrated',
} as const;

async function setSettingsHydrated(): Promise<void> {
  await chrome.storage.local.set({ [TOKEN_KEYS.settingsHydrated]: true });
}

async function isSettingsHydrated(): Promise<boolean> {
  const res = await chrome.storage.local.get(TOKEN_KEYS.settingsHydrated);
  return res[TOKEN_KEYS.settingsHydrated] === true;
}

/**
 * Whether the linked account is Pro. A guest (never linked) or a free account is
 * false → the popup ⚙ gates cadence/duration just like the web. Refreshed by
 * pullSettings(); defaults to false so the gate is closed until proven open.
 */
export async function getProState(): Promise<boolean> {
  const res = await chrome.storage.local.get(TOKEN_KEYS.isPro);
  return res[TOKEN_KEYS.isPro] === true;
}

export interface LinkState {
  linked: boolean;
  email?: string | null;
}

export async function getLinkState(): Promise<LinkState> {
  const res = await chrome.storage.local.get([TOKEN_KEYS.accessToken, TOKEN_KEYS.email]);
  return {
    linked: typeof res[TOKEN_KEYS.accessToken] === 'string',
    email: (res[TOKEN_KEYS.email] as string | undefined) ?? null,
  };
}

export async function disconnect(): Promise<void> {
  await chrome.storage.local.remove([
    TOKEN_KEYS.accessToken,
    TOKEN_KEYS.refreshToken,
    TOKEN_KEYS.expiresAt,
    TOKEN_KEYS.email,
    TOKEN_KEYS.isPro,
    TOKEN_KEYS.settingsHydrated,
  ]);
}

/**
 * Exchange the stored refresh_token for a fresh access/refresh pair (server-side).
 *
 * Disconnect ONLY when the server explicitly rejects the refresh token (401/403 =
 * truly revoked/expired). A network failure (server unreachable, offline, the
 * local web app not running yet after a reboot, a 5xx) is TRANSIENT and must NOT
 * unlink the account — otherwise turning the PC off/on would silently log the
 * user out. The link stays until the user disconnects (or the token is revoked).
 */
async function refreshTokens(): Promise<string | null> {
  const res = await chrome.storage.local.get(TOKEN_KEYS.refreshToken);
  const refreshToken = res[TOKEN_KEYS.refreshToken] as string | undefined;
  if (!refreshToken) return null;

  const resp = await fetch(`${WEB_APP_URL}/api/auth/refresh`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken }),
  }).catch(() => null);

  // network/server unreachable → keep the link, just report "no token right now"
  if (!resp) return null;

  // server reached but explicitly rejected the token → it's revoked: unlink
  if (resp.status === 401 || resp.status === 403) {
    await disconnect();
    return null;
  }

  // any other non-ok (5xx, etc.) is transient → keep the link, retry later
  if (!resp.ok) return null;
  const data = (await resp.json()) as {
    accessToken: string;
    refreshToken: string;
    expiresAt: number | null;
  };
  await chrome.storage.local.set({
    [TOKEN_KEYS.accessToken]: data.accessToken,
    [TOKEN_KEYS.refreshToken]: data.refreshToken,
    [TOKEN_KEYS.expiresAt]: data.expiresAt ? String(data.expiresAt) : '',
  });
  return data.accessToken;
}

/**
 * Return a usable access token, refreshing proactively if the stored one is
 * expired (or within 60s of expiring). Returns null if there's nothing to use.
 */
async function getValidToken(): Promise<string | null> {
  const res = await chrome.storage.local.get([TOKEN_KEYS.accessToken, TOKEN_KEYS.expiresAt]);
  const token = res[TOKEN_KEYS.accessToken] as string | undefined;
  if (!token) return null;

  const expiresAt = Number(res[TOKEN_KEYS.expiresAt]);
  const expiringSoon = !expiresAt || expiresAt * 1000 < Date.now() + 60_000;
  if (expiringSoon) {
    return (await refreshTokens()) ?? null;
  }
  return token;
}

/**
 * Open the web auth bridge, capture the tokens from the redirect fragment,
 * store them, then push local data to the cloud. Returns the synced count.
 */
export async function connectAccount(): Promise<{ syncedSessions: number; email: string | null }> {
  const redirectUri = chrome.identity.getRedirectURL();
  const authUrl = `${WEB_APP_URL}/auth/extension?redirect_uri=${encodeURIComponent(redirectUri)}`;

  const resultUrl = await chrome.identity.launchWebAuthFlow({
    url: authUrl,
    interactive: true,
  });
  if (!resultUrl) throw new Error('Sign-in was cancelled.');

  const fragment = new URL(resultUrl).hash.replace(/^#/, '');
  const params = new URLSearchParams(fragment);
  const accessToken = params.get('access_token');
  const refreshToken = params.get('refresh_token');
  if (!accessToken) throw new Error('No token received. Please try again.');

  const email = decodeEmail(accessToken);
  await chrome.storage.local.set({
    [TOKEN_KEYS.accessToken]: accessToken,
    [TOKEN_KEYS.refreshToken]: refreshToken ?? '',
    [TOKEN_KEYS.expiresAt]: params.get('expires_at') ?? '',
    [TOKEN_KEYS.email]: email,
  });

  // Pull the account's existing data DOWN first, so a fresh install / second
  // machine immediately shows the real fish + badge instead of an empty tank.
  // Then push whatever local guest data we had up. (Pull before push so the
  // local count the popup shows is the account's, not just this install's.)
  await pullData().catch(() => {});
  const synced = await syncNow();
  return { syncedSessions: synced, email };
}

/**
 * Pull EVERYTHING the account needs in a single GET: sessions + active world +
 * settings + Pro status. One round-trip keeps the daily sync to one request
 * (cheaper than a separate /api/settings call). Merges sessions (dedup on id),
 * adopts the cloud world, and applies settings + isPro locally so the background
 * reschedules and the ⚙ gate matches. Returns newly merged sessions. Best-effort.
 */
export async function pullData(): Promise<number> {
  const token = await getValidToken();
  if (!token) return 0;

  const resp = await fetch(`${WEB_APP_URL}/api/sessions/sync`, {
    headers: { Authorization: `Bearer ${token}` },
  }).catch(() => null);
  if (!resp || !resp.ok) return 0;

  const data = (await resp.json().catch(() => ({}))) as {
    sessions?: Session[];
    worldState?: WorldState | null;
    settings?: UserSettings;
    isPro?: boolean;
    preview?: boolean;
  };
  if (data.preview) return 0;

  let merged = 0;
  if (Array.isArray(data.sessions)) {
    merged = await guest.mergeSessions(data.sessions); // dedups on id, triggers onChanged → badge
  }
  if (data.worldState) {
    // Adopt the cloud world progress (clarity + unlocked inhabitants + names) so
    // the popup aquarium matches the account.
    await guest.setWorldState(data.worldState);
  }
  if (typeof data.isPro === 'boolean') {
    await chrome.storage.local.set({ [TOKEN_KEYS.isPro]: data.isPro });
  }
  if (data.settings) {
    // applies web → extension settings (interval/hours/reminder mode) in the same
    // round-trip; triggers storage.onChanged → reschedule.
    await guest.setSettings(data.settings);
  }
  // We now hold the account's real settings (the GET succeeded), so it's safe to
  // push settings from here on. Until this point the extension must NOT push its
  // guest defaults or it would clobber the user's web settings (e.g. work hours).
  await setSettingsHydrated();
  return merged;
}

/** Push everything local to the cloud, refreshing the token as needed. */
export async function syncNow(): Promise<number> {
  let token = await getValidToken();
  if (!token) throw new Error('Not linked.');

  const payload = await guest.exportAll();
  // Guard: never push settings before the first successful pull (see settingsHydrated).
  // Otherwise the extension's guest defaults overwrite what the user set on the web
  // (work hours snapping back to 09:00–18:00 after logout/login). Sessions + world
  // progress still push — they're additive/idempotent and safe.
  if (!(await isSettingsHydrated())) {
    delete (payload as Partial<typeof payload>).settings;
  }
  const post = (t: string) =>
    fetch(`${WEB_APP_URL}/api/sessions/sync`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${t}` },
      body: JSON.stringify(payload),
    });

  let resp = await post(token);

  // Reactive refresh: if the server still rejects the token, try once more
  // with a freshly refreshed one before giving up.
  if (resp.status === 401) {
    const refreshed = await refreshTokens();
    if (!refreshed) throw new Error('Your session expired. Please connect again.');
    token = refreshed;
    resp = await post(token);
    if (resp.status === 401) {
      await disconnect();
      throw new Error('Your session expired. Please connect again.');
    }
  }

  if (!resp.ok) {
    const data = (await resp.json().catch(() => ({}))) as { error?: string };
    throw new Error(data.error ?? 'Sync failed.');
  }
  const data = (await resp.json()) as { syncedSessions?: number };

  // bidirectional: after pushing, pull cloud settings down so web changes
  // (interval, reminder mode, hours) reach the extension. Best-effort.
  await pullSettings().catch(() => {});

  return data.syncedSessions ?? 0;
}

/**
 * Pull the user's settings from the cloud into the local guest store, so the
 * background reschedules with them (web → extension). Returns true if applied.
 */
export async function pullSettings(): Promise<boolean> {
  const token = await getValidToken();
  if (!token) return false;

  const resp = await fetch(`${WEB_APP_URL}/api/settings`, {
    headers: { Authorization: `Bearer ${token}` },
  }).catch(() => null);
  if (!resp || !resp.ok) return false;

  const data = (await resp.json()) as {
    settings?: UserSettings;
    isPro?: boolean;
    preview?: boolean;
  };
  if (!data.settings || data.preview) return false;

  await chrome.storage.local.set({ [TOKEN_KEYS.isPro]: data.isPro === true });
  await guest.setSettings(data.settings); // triggers storage.onChanged → reschedule
  await setSettingsHydrated(); // we now hold the account's real settings → safe to push
  return true;
}

/** Best-effort email from the JWT payload (display only — never trusted). */
function decodeEmail(jwt: string): string | null {
  try {
    const payload = jwt.split('.')[1];
    if (!payload) return null;
    const json = JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))) as {
      email?: unknown;
    };
    return typeof json.email === 'string' ? json.email : null;
  } catch {
    return null;
  }
}
