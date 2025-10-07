import { describe, expect, it } from "vitest";
import { recipeDiscoveryAgent } from "@/agents/recipeDiscoveryAgent";

describe("recipeDiscoveryAgent", () => {
  it("returns featured dishes when query is empty", () => {
    const result = recipeDiscoveryAgent.suggestByQuery("");
    expect(result.length).toBeGreaterThan(0);
  });

  it("filters dishes by query keyword", () => {
    const result = recipeDiscoveryAgent.suggestByQuery("biryani");
    expect(result.some((dish) => dish.id === "in-hyderabadi-biryani")).toBe(true);
  });

  it("filters dishes by signal", () => {
    const result = recipeDiscoveryAgent.filterBySignals(["vegetarian"]);
    expect(result.every((dish) => dish.signals?.includes("vegetarian"))).toBe(true);
  });

  it("returns dishes by country iso", () => {
    const result = recipeDiscoveryAgent.getByCountry("IT");
    expect(result).toHaveLength(3);
  });
});
