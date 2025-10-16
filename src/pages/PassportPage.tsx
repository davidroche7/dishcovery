import { Link } from "react-router-dom";
import { useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import isoCountries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { recipeDiscoveryAgent } from "@agents/recipeDiscoveryAgent";
import { countryRecipes } from "@agents/data/countries";
import { getCountryMetadata } from "@data/countryMetadata";
import { useSession } from "@agents/session";
import "./PassportPage.css";

isoCountries.registerLocale(enLocale);

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Type assertion for additional methods
const countries = isoCountries as typeof isoCountries & {
  numericToAlpha2: (numeric: string) => string | undefined;
  getAlpha2Codes: () => { [key: string]: string };
  getName: (code: string, lang: string) => string | undefined;
};

const countryMap = recipeDiscoveryAgent.getCountryDishMap();
const countryNameMap = new Map(countryRecipes.map((entry) => [entry.iso2, entry.name]));

const PassportPage = () => {
  const { isAuthenticated, user, toggleVisitedCountry } = useSession();
  const [hoveredCountry, setHoveredCountry] = useState<string | null>(null);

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

  const visited = new Set(user.visitedCountries);
  const totalCountries = 195; // Approximate number of countries
  const visitedCount = visited.size;
  const completionPercentage = Math.round((visitedCount / totalCountries) * 100);

  return (
    <section className="passport-page">
      <header className="passport-page__header">
        <div className="passport-page__title">
          <h2>{user.username}&rsquo;s Culinary Passport</h2>
          <p className="passport-page__subtitle">
            Track your global culinary journey
          </p>
        </div>
      </header>

      <div className="passport-page__stats">
        <div className="passport-page__stat">
          <span className="passport-page__stat-value">{visitedCount}</span>
          <span className="passport-page__stat-label">Countries Explored</span>
        </div>
        <div className="passport-page__stat">
          <span className="passport-page__stat-value">{completionPercentage}%</span>
          <span className="passport-page__stat-label">World Coverage</span>
        </div>
      </div>

      <div className="passport-page__map-container">
        <h3>Your Culinary World Map</h3>
        <p className="passport-page__map-hint">
          Countries you've explored are highlighted in teal
        </p>
        <ComposableMap
          className="passport-page__map"
          projectionConfig={{ scale: 147 }}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }) =>
              geographies.map((geo) => {
                const numericCode = String(geo.id).padStart(3, '0');
                let geoIso2 = countries.numericToAlpha2(numericCode)?.toUpperCase();

                if (!geoIso2 && geo.properties.name) {
                  const allCountries = countries.getAlpha2Codes();
                  geoIso2 = Object.keys(allCountries).find(
                    code => countries.getName(code, "en")?.toLowerCase() === geo.properties.name.toLowerCase()
                  );
                }

                const isVisited = geoIso2 && visited.has(geoIso2);
                const isHovered = geoIso2 === hoveredCountry;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={isVisited ? (isHovered ? "#5ed5b8" : "#6fedd8") : (isHovered ? "#e8f5f3" : "#d1ddd9")}
                    stroke="#8fa9a3"
                    strokeWidth={0.5}
                    onMouseEnter={() => geoIso2 && setHoveredCountry(geoIso2)}
                    onMouseLeave={() => setHoveredCountry(null)}
                    style={{
                      cursor: "pointer",
                      outline: "none",
                      transition: "fill 0.2s ease"
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ComposableMap>
      </div>

      <div className="passport-page__list-section">
        <h3>Visited Countries</h3>
        {visitedCount === 0 ? (
          <div className="passport-page__empty">
            <p>Your passport is empty! Start exploring by visiting country pages and marking countries you've tasted.</p>
            <Link to="/" className="passport-page__cta">Explore the World Map</Link>
          </div>
        ) : (
          <ul className="passport-page__list" data-testid="passport-list">
            {Array.from(visited).sort((a, b) => {
              const nameA = countryNameMap.get(a) ?? a;
              const nameB = countryNameMap.get(b) ?? b;
              return nameA.localeCompare(nameB);
            }).map((iso2) => {
              const dishes = countryMap.get(iso2) ?? [];
              const label = countryNameMap.get(iso2) ?? iso2;
              const metadata = getCountryMetadata(iso2);

              return (
                <li key={iso2} className="passport-page__item">
                  <div className="passport-page__item-header">
                    {metadata?.flag.svgPath && (
                      <img
                        src={metadata.flag.svgPath}
                        alt={`${label} flag`}
                        className="passport-page__flag"
                      />
                    )}
                    <div className="passport-page__item-info">
                      <h4>{label}</h4>
                      <span className="passport-page__dish-count">
                        {dishes.length} {dishes.length === 1 ? 'dish' : 'dishes'}
                      </span>
                    </div>
                  </div>
                  <div className="passport-page__item-actions">
                    <Link to={`/country/${iso2}`} className="passport-page__view-link">
                      View Dishes
                    </Link>
                    <button
                      type="button"
                      className="passport-page__remove-btn"
                      onClick={() => toggleVisitedCountry(iso2)}
                      aria-label={`Remove ${label} from passport`}
                    >
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
};

export default PassportPage;
