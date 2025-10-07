import { useMemo, useState } from "react";
import { useParams } from "react-router-dom";
import { recipeDiscoveryAgent } from "@agents/recipeDiscoveryAgent";
import { allMealTypes, useMealFilters, MealType } from "@hooks/useMealFilters";
import { useSession } from "@agents/session";
import "./CountryPage.css";

const typeLabels: Record<MealType, string> = {
  main: "Main Course",
  dessert: "Dessert",
  drink: "Drink",
  vegetarian: "Vegetarian"
};

const hostFromUrl = (value: string) => {
  try {
    const host = new URL(value).hostname;
    return host.startsWith("www.") ? host.slice(4) : host;
  } catch {
    return value;
  }
};

const CountryPage = () => {
  const { iso2 } = useParams();
  const countryCode = iso2?.toUpperCase() ?? "";
  const { activeFilters, toggleFilter, resetFilters, isActive } = useMealFilters();
  const { isAuthenticated, user, toggleVisitedCountry } = useSession();
  const [feedback, setFeedback] = useState<string | null>(null);

  const dishes = useMemo(() => {
    if (!countryCode) {
      return [];
    }
    return recipeDiscoveryAgent.getByCountry(countryCode, activeFilters);
  }, [countryCode, activeFilters]);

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
    } catch (error) {
      setFeedback(error instanceof Error ? error.message : "Unable to update passport.");
    }
  };

  return (
    <section className="country-page">
      <header>
        <h2>{countryCode} National Dishes</h2>
        <p>
          Explore national dishes, historical context, and recipes curated by the
          Dishcovery agents.
        </p>
        <div className="country-page__meta">
          {isAuthenticated ? (
            <button
              type="button"
              className={isVisited ? "passport-toggle passport-toggle--active" : "passport-toggle"}
              onClick={handleToggleVisited}
            >
              {isVisited ? "✓ In your passport" : "Add to passport"}
            </button>
          ) : (
            <span className="country-page__hint">
              Log in to add this country to your passport.
            </span>
          )}
        </div>
        {feedback && <p className="country-page__feedback">{feedback}</p>}
      </header>

      <div className="country-page__filters">
        {allMealTypes.map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => toggleFilter(type)}
            aria-pressed={isActive(type)}
            className={isActive(type) ? "filter filter--active" : "filter"}
          >
            {typeLabels[type]}
          </button>
        ))}
        <button type="button" className="filter filter--reset" onClick={resetFilters}>
          Reset Filters
        </button>
      </div>

      <ul className="country-page__results" data-testid="country-results">
        {dishes.map((dish) => (
          <li key={dish.id} className="country-page__card">
            <header>
              <h3>{dish.title}</h3>
            </header>
            <p>{dish.summary}</p>
            {dish.history && <p className="country-page__history">{dish.history}</p>}
            <div className="country-page__links">
              {dish.recipeUrl && (
                <a href={dish.recipeUrl} target="_blank" rel="noreferrer">
                  View recipe
                </a>
              )}
              {dish.sources && (
                <ul className="country-page__sources">
                  {dish.sources.map((source) => (
                    <li key={source}>
                      <a href={source} target="_blank" rel="noreferrer">
                        {hostFromUrl(source)}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <footer>
              {dish.signals?.map((signal) => (
                <span key={signal} className="country-page__badge">
                  {signal}
                </span>
              ))}
            </footer>
          </li>
        ))}
        {dishes.length === 0 && (
          <li className="country-page__empty">
            No dishes match the selected filters yet. Try resetting filters or come
            back as the collection grows.
          </li>
        )}
      </ul>
    </section>
  );
};

export default CountryPage;
