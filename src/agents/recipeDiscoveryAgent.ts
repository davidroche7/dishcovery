import { countryRecipes } from "./data/countries";
import { RecipeSuggestion, Agent } from "./types";

type SuggestionInput =
  | { type: "query"; value: string }
  | { type: "signals"; value: string[] }
  | { type: "country"; iso2: string; signals?: string[] };

type SuggestionOutput = RecipeSuggestion[];

const normalise = (value: string) => value.trim().toLowerCase();

export const recipeDiscoveryAgent: Agent<SuggestionInput, SuggestionOutput> & {
  getFeatured: () => RecipeSuggestion[];
  getCountryDishMap: () => Map<string, SuggestionOutput>;
  suggestByQuery: (query: string) => SuggestionOutput;
  filterBySignals: (signals: string[]) => SuggestionOutput;
  getByCountry: (iso2: string, signals?: string[]) => SuggestionOutput;
} = {
  name: "recipe-discovery-agent",
  description:
    "Routes culinary preferences to curated national dishes with safety filters applied.",

  run(input) {
    switch (input.type) {
      case "query":
        return this.suggestByQuery(input.value);
      case "signals":
        return this.filterBySignals(input.value);
      case "country":
        return this.getByCountry(input.iso2, input.signals);
      default:
        return this.getFeatured();
    }
  },

  suggestByQuery(query: string) {
    if (!query.trim()) {
      return this.getFeatured();
    }

    const lower = normalise(query);
    return countryRecipes
      .flatMap((country) => country.dishes)
      .filter(
        (dish) =>
          normalise(dish.title).includes(lower) ||
          normalise(dish.summary).includes(lower) ||
          dish.signals?.some((signal) => normalise(signal).includes(lower))
      )
      .slice(0, 12);
  },

  filterBySignals(signals: string[]) {
    const targets = signals.map(normalise);
    return countryRecipes
      .flatMap((country) => country.dishes)
      .filter((dish) =>
        targets.every((signal) =>
          dish.signals?.map(normalise).includes(signal)
        )
      );
  },

  getByCountry(iso2: string, signals?: string[]) {
    const country = countryRecipes.find(
      (entry) => entry.iso2.toUpperCase() === iso2.toUpperCase()
    );
    if (!country) {
      return [];
    }

    if (!signals || signals.length === 0) {
      return country.dishes;
    }

    return country.dishes.filter((dish) =>
      signals.every((signal) =>
        dish.signals?.map(normalise).includes(normalise(signal))
      )
    );
  },

  getFeatured() {
    return countryRecipes.flatMap((country) => country.dishes).slice(0, 6);
  },

  getCountryDishMap() {
    return new Map(countryRecipes.map((entry) => [entry.iso2, entry.dishes]));
  }
} as const;

// Ensure runtime contract
recipeDiscoveryAgent.getFeatured().forEach((suggestion) => {
  if (!suggestion.id || !suggestion.title) {
    throw new Error("Invalid featured suggestion seed data.");
  }
});
