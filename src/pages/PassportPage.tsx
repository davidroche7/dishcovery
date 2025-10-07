import { Link } from "react-router-dom";
import { recipeDiscoveryAgent } from "@agents/recipeDiscoveryAgent";
import { countryRecipes } from "@agents/data/countries";
import { useSession } from "@agents/session";
import "./PassportPage.css";

const countryMap = recipeDiscoveryAgent.getCountryDishMap();
const countryNameMap = new Map(countryRecipes.map((entry) => [entry.iso2, entry.name]));

const PassportPage = () => {
  const { isAuthenticated, user, toggleVisitedCountry } = useSession();

  if (!isAuthenticated || !user) {
    return (
      <section className="passport-page">
        <h2>Dishcovery Passport</h2>
        <p>
          Sign up or log in to track the countries you have tasted, curate lists, and
          submit recipes.
        </p>
        <div className="passport-page__actions">
          <Link to="/auth/login">Log in</Link>
          <Link to="/auth/signup">Create account</Link>
        </div>
      </section>
    );
  }

  const visited = user.visitedCountries;

  return (
    <section className="passport-page">
      <header>
        <h2>{user.username}&rsquo;s culinary passport</h2>
        <p>
          You have explored <strong>{visited.length}</strong>{" "}
          {visited.length === 1 ? "country" : "countries"} so far.
        </p>
      </header>

      <ul className="passport-page__list" data-testid="passport-list">
        {visited.length === 0 && (
          <li className="passport-page__empty">
            Select a country on the world map or mark one from a country page to begin
            your journey.
          </li>
        )}
        {visited.map((iso2) => {
          const dishes = countryMap.get(iso2) ?? [];
          const label = countryNameMap.get(iso2) ?? iso2;
          return (
            <li key={iso2} className="passport-page__item">
              <header>
                <h3>{label}</h3>
                <span>{dishes.length} national dishes catalogued</span>
              </header>
              <div className="passport-page__links">
                <Link to={`/country/${iso2}`}>View dishes</Link>
                <button type="button" onClick={() => toggleVisitedCountry(iso2)}>
                  Remove from passport
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};

export default PassportPage;
