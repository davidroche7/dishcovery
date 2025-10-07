const USERS_KEY = "dishcovery.users";
const SESSION_KEY = "dishcovery.session";

type StoredUser = {
  username: string;
  email: string;
  passwordHash: string;
  salt: string;
  createdAt: string;
  visitedCountries: string[];
};

type SessionRecord = {
  username: string;
  issuedAt: string;
};

const getStorage = (): Storage | null => {
  if (typeof window === "undefined") {
    return null;
  }

  try {
    window.localStorage.setItem("__test__", "1");
    window.localStorage.removeItem("__test__");
    return window.localStorage;
  } catch {
    return null;
  }
};

const memoryStore = new Map<string, string>();

const read = (key: string): string | null => {
  const storage = getStorage();
  if (storage) {
    return storage.getItem(key);
  }
  return memoryStore.get(key) ?? null;
};

const write = (key: string, value: string) => {
  const storage = getStorage();
  if (storage) {
    storage.setItem(key, value);
    return;
  }
  memoryStore.set(key, value);
};

const remove = (key: string) => {
  const storage = getStorage();
  if (storage) {
    storage.removeItem(key);
    return;
  }
  memoryStore.delete(key);
};

export const readUsers = (): StoredUser[] => {
  const raw = read(USERS_KEY);
  if (!raw) {
    return [];
  }

  try {
    return JSON.parse(raw) as StoredUser[];
  } catch {
    return [];
  }
};

export const writeUsers = (users: StoredUser[]) => {
  write(USERS_KEY, JSON.stringify(users));
};

export const readSession = (): SessionRecord | null => {
  const raw = read(SESSION_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as SessionRecord;
  } catch {
    return null;
  }
};

export const writeSession = (session: SessionRecord | null) => {
  if (!session) {
    remove(SESSION_KEY);
    return;
  }
  write(SESSION_KEY, JSON.stringify(session));
};

export type { StoredUser, SessionRecord };
