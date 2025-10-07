import { beforeEach, describe, expect, it } from "vitest";
import { sessionAgent } from "@/agents/session";

describe("sessionAgent", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("registers a new user and returns public profile", async () => {
    const user = await sessionAgent.register({
      username: "explorer",
      email: "explorer@example.com",
      password: "supersecret"
    });

    expect(user.username).toBe("explorer");
    expect(user.visitedCountries).toEqual([]);

    const current = sessionAgent.getCurrentUser();
    expect(current?.username).toBe("explorer");
  });

  it("prevents duplicate usernames", async () => {
    await sessionAgent.register({
      username: "duplicate",
      email: "dup@example.com",
      password: "doubleup12"
    });

    await expect(
      sessionAgent.register({
        username: "duplicate",
        email: "another@example.com",
        password: "doubleup12"
      })
    ).rejects.toThrow("Username already exists. Choose a different one.");
  });

  it("rejects login with incorrect password", async () => {
    await sessionAgent.register({
      username: "tester",
      email: "tester@example.com",
      password: "correct-horse"
    });

    await expect(
      sessionAgent.login({ username: "tester", password: "wrong" })
    ).rejects.toThrow("Invalid credentials.");
  });

  it("toggles visited countries", async () => {
    await sessionAgent.register({
      username: "taster",
      email: "taster@example.com",
      password: "savoury123"
    });

    let updated = await sessionAgent.toggleVisitedCountry("IT");
    expect(updated.visitedCountries).toContain("IT");

    updated = await sessionAgent.toggleVisitedCountry("IT");
    expect(updated.visitedCountries).not.toContain("IT");
  });
});
