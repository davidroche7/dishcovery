import { z } from "zod";
import { readSession, readUsers, writeSession, writeUsers, type StoredUser } from "./storage";

export type SessionUser = {
  username: string;
  email: string;
  createdAt: string;
  visitedCountries: string[];
};

const registrationSchema = z.object({
  username: z
    .string()
    .min(3)
    .max(24)
    .regex(/^[a-z0-9_-]+$/i, "Username can contain letters, numbers, underscores, and hyphens only."),
  email: z.string().email(),
  password: z.string().min(8, "Password must be at least 8 characters.")
});

const loginSchema = z.object({
  username: z.string().min(1),
  password: z.string().min(1)
});

const isoSchema = z.string().length(2);

const toHex = (buffer: ArrayBuffer) =>
  Array.from(new Uint8Array(buffer))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");

const deriveHash = async (password: string, salt: string) => {
  const crypto = globalThis.crypto;
  if (!crypto?.subtle) {
    throw new Error("Secure crypto support is required for hashing.");
  }

  const encoder = new TextEncoder();
  const data = encoder.encode(`${password}:${salt}`);

  const digest = await crypto.subtle.digest("SHA-256", data);
  return toHex(digest);
};

const generateSalt = () => {
  const crypto = globalThis.crypto;
  if (!crypto?.getRandomValues) {
    throw new Error("Secure random support is required for generating salts.");
  }
  const buffer = new Uint8Array(16);
  crypto.getRandomValues(buffer);
  return toHex(buffer.buffer);
};

const toPublicUser = (user: StoredUser): SessionUser => ({
  username: user.username,
  email: user.email,
  createdAt: user.createdAt,
  visitedCountries: user.visitedCountries ?? []
});

const findUser = (username: string): StoredUser | null => {
  const users = readUsers();
  return users.find((entry) => entry.username.toLowerCase() === username.toLowerCase()) ?? null;
};

const saveUser = (user: StoredUser) => {
  const users = readUsers();
  const existingIndex = users.findIndex(
    (entry) => entry.username.toLowerCase() === user.username.toLowerCase()
  );

  if (existingIndex >= 0) {
    users[existingIndex] = user;
  } else {
    users.push(user);
  }

  writeUsers(users);
};

export const sessionAgent = {
  async register(input: z.infer<typeof registrationSchema>) {
    const payload = registrationSchema.parse(input);

    const duplicate = findUser(payload.username);
    if (duplicate) {
      throw new Error("Username already exists. Choose a different one.");
    }

    const salt = generateSalt();
    const passwordHash = await deriveHash(payload.password, salt);

    const user: StoredUser = {
      username: payload.username,
      email: payload.email,
      passwordHash,
      salt,
      createdAt: new Date().toISOString(),
      visitedCountries: []
    };

    saveUser(user);
    writeSession({ username: user.username, issuedAt: new Date().toISOString() });

    return toPublicUser(user);
  },

  async login(input: z.infer<typeof loginSchema>) {
    const payload = loginSchema.parse(input);
    const user = findUser(payload.username);

    if (!user) {
      throw new Error("User not found.");
    }

    const hash = await deriveHash(payload.password, user.salt);
    if (hash !== user.passwordHash) {
      throw new Error("Invalid credentials.");
    }

    writeSession({ username: user.username, issuedAt: new Date().toISOString() });
    return toPublicUser(user);
  },

  logout() {
    writeSession(null);
  },

  getCurrentUser(): SessionUser | null {
    const session = readSession();
    if (!session) {
      return null;
    }
    const user = findUser(session.username);
    return user ? toPublicUser(user) : null;
  },

  getVisitedCountries(): string[] {
    const current = this.getCurrentUser();
    return current?.visitedCountries ?? [];
  },

  async toggleVisitedCountry(iso2: string) {
    const session = readSession();
    if (!session) {
      throw new Error("Not authenticated.");
    }

    const country = isoSchema.parse(iso2.toUpperCase());
    const user = findUser(session.username);

    if (!user) {
      throw new Error("User not found.");
    }

    const visited = new Set(user.visitedCountries ?? []);
    if (visited.has(country)) {
      visited.delete(country);
    } else {
      visited.add(country);
    }

    user.visitedCountries = Array.from(visited).sort();
    saveUser(user);

    return toPublicUser(user);
  }
};
