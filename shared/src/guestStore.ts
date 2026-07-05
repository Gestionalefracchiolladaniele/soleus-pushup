import {
  DEFAULT_SETTINGS,
  DEFAULT_WORLD_STATE,
  type GuestExport,
  type Session,
  type UserSettings,
  type WorldState,
} from './types';

/**
 * Guest-first storage. The app works without an account (less friction).
 * KeyValueStore is a storage-agnostic façade:
 *   - web → localStorageStore
 *   - extension → chrome.storage.local adapter (extension/src/storage.ts)
 * exportAll() produces a payload to push to the cloud when the account is linked.
 */

export interface KeyValueStore {
  get(key: string): Promise<string | null>;
  set(key: string, value: string): Promise<void>;
  remove(key: string): Promise<void>;
}

const KEYS = {
  sessions: 'soleup.guest.sessions',
  settings: 'soleup.guest.settings',
  world: 'soleup.guest.worldState',
} as const;

async function readJson<T>(store: KeyValueStore, key: string, fallback: T): Promise<T> {
  const raw = await store.get(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function createGuestStore(store: KeyValueStore) {
  return {
    async getSessions(): Promise<Session[]> {
      return readJson<Session[]>(store, KEYS.sessions, []);
    },

    async addSession(
      session: Omit<Session, 'id' | 'createdAt'> & Partial<Pick<Session, 'id' | 'createdAt'>>,
    ): Promise<Session> {
      const sessions = await readJson<Session[]>(store, KEYS.sessions, []);
      const full: Session = {
        id: session.id ?? cryptoRandomId(),
        userId: session.userId ?? null,
        durationSec: session.durationSec,
        completed: session.completed,
        world: session.world,
        createdAt: session.createdAt ?? new Date().toISOString(),
      };
      sessions.push(full);
      await store.set(KEYS.sessions, JSON.stringify(sessions));
      return full;
    },

    /**
     * Merge sessions from the cloud into the local store, deduping on id. Used
     * when the extension pulls an account's history down (fresh install / second
     * machine). Returns how many new sessions were added. Atomic: one write.
     */
    async mergeSessions(incoming: Session[]): Promise<number> {
      if (incoming.length === 0) return 0;
      const local = await readJson<Session[]>(store, KEYS.sessions, []);
      const seen = new Set(local.map((s) => s.id));
      let added = 0;
      for (const s of incoming) {
        if (s && typeof s.id === 'string' && !seen.has(s.id)) {
          local.push(s);
          seen.add(s.id);
          added += 1;
        }
      }
      if (added > 0) await store.set(KEYS.sessions, JSON.stringify(local));
      return added;
    },

    async getSettings(): Promise<UserSettings> {
      return readJson<UserSettings>(store, KEYS.settings, DEFAULT_SETTINGS);
    },

    async setSettings(settings: UserSettings): Promise<void> {
      await store.set(KEYS.settings, JSON.stringify(settings));
    },

    async getWorldState(): Promise<WorldState> {
      return readJson<WorldState>(store, KEYS.world, DEFAULT_WORLD_STATE);
    },

    async setWorldState(state: WorldState): Promise<void> {
      await store.set(KEYS.world, JSON.stringify(state));
    },

    /** Everything local, ready to push to the cloud on account link. */
    async exportAll(): Promise<GuestExport> {
      return {
        sessions: await readJson<Session[]>(store, KEYS.sessions, []),
        settings: await readJson<UserSettings>(store, KEYS.settings, DEFAULT_SETTINGS),
        worldState: await readJson<WorldState>(store, KEYS.world, DEFAULT_WORLD_STATE),
      };
    },

    async clear(): Promise<void> {
      await store.remove(KEYS.sessions);
      await store.remove(KEYS.settings);
      await store.remove(KEYS.world);
    },
  };
}

export type GuestStore = ReturnType<typeof createGuestStore>;

/** Browser localStorage adapter (web). */
export function localStorageStore(): KeyValueStore {
  return {
    async get(key) {
      return typeof localStorage !== 'undefined' ? localStorage.getItem(key) : null;
    },
    async set(key, value) {
      if (typeof localStorage !== 'undefined') localStorage.setItem(key, value);
    },
    async remove(key) {
      if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
    },
  };
}

function cryptoRandomId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return `g_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}
