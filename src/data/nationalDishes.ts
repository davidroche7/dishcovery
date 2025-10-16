/**
 * National Dishes Database
 * All dishes are now organized by region in src/data/dishes/[region].ts
 * Regional files: africa.ts, americas.ts, asia.ts, europe.ts, oceania.ts
 */
import { recipeSuggestionSchema, type RecipeSuggestion } from "@/agents/types";
import { allRegionalDishes } from "./dishes";

export const nationalDishes: RecipeSuggestion[] = allRegionalDishes.map((dish) =>
  recipeSuggestionSchema.parse(dish)
);
