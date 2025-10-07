import isoCountries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { nationalDishes } from "@/data/nationalDishes";
import type { RecipeSuggestion } from "../types";

isoCountries.registerLocale(enLocale);

export type CountryRecipes = {
  iso2: string;
  name: string;
  dishes: RecipeSuggestion[];
};

const dishMap = nationalDishes.reduce<Map<string, RecipeSuggestion[]>>((acc, dish) => {
  const iso = dish.countryIso.toUpperCase();
  if (!acc.has(iso)) {
    acc.set(iso, []);
  }
  acc.get(iso)?.push(dish);
  return acc;
}, new Map());

export const countryRecipes: CountryRecipes[] = Array.from(dishMap.entries())
  .map(([iso, dishes]) => ({
    iso2: iso,
    name: isoCountries.getName(iso, "en") ?? iso,
    dishes: dishes.sort((a, b) => a.title.localeCompare(b.title))
  }))
  .sort((a, b) => a.name.localeCompare(b.name));
