import { type CountryMetadata } from "@data/countryMetadata";
import "./CountryHeader.css";

interface CountryHeaderProps {
  metadata: CountryMetadata;
  dishCount: number;
  onTogglePassport?: () => void;
  isVisited?: boolean;
  showPassportButton?: boolean;
}

export const CountryHeader = ({
  metadata,
  dishCount,
  onTogglePassport,
  isVisited,
  showPassportButton
}: CountryHeaderProps) => {
  return (
    <header className="country-header">
      <div className="country-header__content">
        <div className="country-header__flag-section">
          <img
            src={metadata.flag.svgPath}
            alt={metadata.flag.alt}
            className="country-header__flag"
            onError={(event) => {
              const element = event.currentTarget as HTMLImageElement;
              element.style.display = "none";
            }}
          />
        </div>

        <div className="country-header__info">
          <h1 className="country-header__name">{metadata.name}</h1>
          <p className="country-header__tagline">{metadata.cuisineSummary}</p>

          <div className="country-header__stats">
            <div className="country-header__stat">
              <span className="country-header__stat-icon">📍</span>
              <span className="country-header__stat-label">Capital:</span>
              <span className="country-header__stat-value">{metadata.capital}</span>
            </div>
            <div className="country-header__stat">
              <span className="country-header__stat-icon">👥</span>
              <span className="country-header__stat-label">Population:</span>
              <span className="country-header__stat-value">{metadata.populationMillions}M</span>
            </div>
            <div className="country-header__stat">
              <span className="country-header__stat-icon">🍽️</span>
              <span className="country-header__stat-label">Dishes:</span>
              <span className="country-header__stat-value">{dishCount}</span>
            </div>
          </div>

          {showPassportButton && onTogglePassport && (
            <button
              type="button"
              className={`country-header__passport-btn ${isVisited ? "country-header__passport-btn--active" : ""}`}
              onClick={onTogglePassport}
            >
              {isVisited ? "✓ In Your Passport" : "Add Country to Passport"}
            </button>
          )}
        </div>
      </div>

      <div className="country-header__decoration" aria-hidden="true">
        <div className="country-header__decoration-circle country-header__decoration-circle--1" />
        <div className="country-header__decoration-circle country-header__decoration-circle--2" />
        <div className="country-header__decoration-circle country-header__decoration-circle--3" />
      </div>
    </header>
  );
};
