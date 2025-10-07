import { useMemo, useState } from "react";

export type MealType = "main" | "dessert" | "drink" | "vegetarian";

export const allMealTypes: MealType[] = ["main", "dessert", "drink", "vegetarian"];

export const useMealFilters = () => {
  const [selected, setSelected] = useState<MealType[]>([]);

  const toggleFilter = (meal: MealType) =>
    setSelected((current) =>
      current.includes(meal)
        ? current.filter((item) => item !== meal)
        : [...current, meal]
    );

  const resetFilters = () => setSelected([]);

  const activeFilters = useMemo(() => selected.sort(), [selected]);

  return {
    activeFilters,
    toggleFilter,
    resetFilters,
    isActive: (meal: MealType) => selected.includes(meal)
  };
};
