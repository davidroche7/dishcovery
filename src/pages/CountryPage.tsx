import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { recipeDiscoveryAgent } from "@agents/recipeDiscoveryAgent";
import { getCountryMetadata } from "@data/countryMetadata";
import { useSession } from "@agents/session";
import { CountryHeader } from "@components/country/CountryHeader";
import { DishCategory } from "@components/country/DishCategory";
import type { RecipeSuggestion } from "@agents/types";
import "./CountryPage.css";

const CountryPage = () => {
  const { iso2 } = useParams();
  const countryCode = iso2?.toUpperCase() ?? "";
  const { isAuthenticated, user, toggleVisitedCountry } = useSession();
  const [feedback, setFeedback] = useState<string | null>(null);

  const metadata = getCountryMetadata(countryCode);

  // Get all dishes for this country (no filters for now)
  const allDishes = useMemo(() => {
    if (!countryCode) {
      return [];
    }
    return recipeDiscoveryAgent.getByCountry(countryCode, []);
  }, [countryCode]);

  // Categorize dishes by type
  const categorizedDishes = useMemo(() => {
    const mains: RecipeSuggestion[] = [];
    const desserts: RecipeSuggestion[] = [];
    const drinks: RecipeSuggestion[] = [];
    const vegetarian: RecipeSuggestion[] = [];

    allDishes.forEach((dish) => {
      const signals = dish.signals || [];

      // Main courses (not dessert or drink)
      if (signals.includes("main")) {
        mains.push(dish);
      }

      // Desserts
      if (signals.includes("dessert")) {
        desserts.push(dish);
      }

      // Drinks
      if (signals.includes("drink")) {
        drinks.push(dish);
      }

      // Vegetarian (if not already in other categories)
      if (signals.includes("vegetarian") && !signals.includes("main") && !signals.includes("dessert") && !signals.includes("drink")) {
        vegetarian.push(dish);
      }
    });

    return { mains, desserts, drinks, vegetarian };
  }, [allDishes]);

  const visited = user?.visitedCountries ?? [];
  const isVisited = countryCode ? visited.includes(countryCode) : false;

  const handleToggleVisited = async () => {
    if (!countryCode) {
      return;
    }
    setFeedback(null);
    try {
      await toggleVisitedCountry(countryCode);
      setFeedback(isVisited ? "Removed from passport." : "Added to passport!");
      // Clear feedback after 3 seconds
      setTimeout(() => setFeedback(null), 3000);
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Unable to update passport.");
    }
  };

  if (!metadata) {
    return (
      <section className="country-page">
        <div className="country-page__error">
          <h2>Country Not Found</h2>
          <p>We couldn't find information for this country. Please try another one.</p>
        </div>
      </section>
    );
  }

  return (
    <section className="country-page">
      <CountryHeader
        metadata={metadata}
        dishCount={allDishes.length}
        onTogglePassport={isAuthenticated ? handleToggleVisited : undefined}
        isVisited={isVisited}
        showPassportButton={isAuthenticated}
      />

      {feedback && (
        <div className="country-page__feedback" role="status">
          {feedback}
        </div>
      )}

      <div className="country-page__content">
        {allDishes.length === 0 ? (
          <div className="country-page__empty">
            <p>No dishes available for this country yet. Check back soon as we continue to expand our collection!</p>
          </div>
        ) : (
          <>
            <DishCategory
              title="Main Courses"
              icon="🍽️"
              dishes={categorizedDishes.mains}
            />

            <DishCategory
              title="Desserts"
              icon="🍰"
              dishes={categorizedDishes.desserts}
            />

            <DishCategory
              title="Drinks"
              icon="🍹"
              dishes={categorizedDishes.drinks}
            />

            <DishCategory
              title="Vegetarian Specialties"
              icon="🌱"
              dishes={categorizedDishes.vegetarian}
            />
          </>
        )}
      </div>
    </section>
  );
};

export default CountryPage;
