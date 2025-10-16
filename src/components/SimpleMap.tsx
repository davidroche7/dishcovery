import { useState } from "react";
import { ComposableMap, Geographies, Geography } from "react-simple-maps";
import { useNavigate } from "react-router-dom";
import isoCountries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { getCountryMetadata } from "@data/countryMetadata";
import { recipeDiscoveryAgent } from "@agents/recipeDiscoveryAgent";
import "./SimpleMap.css";

isoCountries.registerLocale(enLocale);

const geoUrl = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

// Type assertion for methods not in base types
const countries = isoCountries as typeof isoCountries & {
  numericToAlpha2: (numeric: string) => string | undefined;
  getAlpha2Codes: () => { [key: string]: string };
  alpha2ToAlpha3: (iso2: string) => string | undefined;
};

type HoveredCountryData = {
  name: string;
  iso2: string;
  iso3: string;
  flag?: string;
  population?: number;
  capital?: string;
  dishCount: number;
};

export const SimpleMap = () => {
  const navigate = useNavigate();
  const [hoveredCountry, setHoveredCountry] = useState<HoveredCountryData | null>(null);
  const [tooltipPos, setTooltipPos] = useState<{ x: number; y: number } | null>(null);

  const handleMouseEnter = (geo: any, event: any) => {
    // Try to get ISO2 from numeric code first
    const numericCode = String(geo.id).padStart(3, '0');
    let iso2 = countries.numericToAlpha2(numericCode)?.toUpperCase();

    // Fallback: try to get ISO2 from country name
    if (!iso2 && geo.properties.name) {
      const allCountries = countries.getAlpha2Codes();
      iso2 = Object.keys(allCountries).find(
        code => countries.getName(code, "en")?.toLowerCase() === geo.properties.name.toLowerCase()
      );
    }

    if (!iso2) return;

    const name = countries.getName(iso2, "en") || geo.properties.name;
    const iso3 = countries.alpha2ToAlpha3(iso2);
    const metadata = getCountryMetadata(iso2);
    const dishes = recipeDiscoveryAgent.getByCountry(iso2, []);

    setHoveredCountry({
      name,
      iso2,
      iso3: iso3 || '',
      flag: metadata?.flag.svgPath,
      population: metadata?.populationMillions,
      capital: metadata?.capital,
      dishCount: dishes.length
    });
    setTooltipPos({ x: event.clientX, y: event.clientY });
  };

  const handleMouseMove = (event: any) => {
    if (hoveredCountry) {
      setTooltipPos({ x: event.clientX, y: event.clientY });
    }
  };

  const handleMouseLeave = () => {
    setHoveredCountry(null);
    setTooltipPos(null);
  };

  const handleClick = (geo: any) => {
    // Same conversion logic as hover
    const numericCode = String(geo.id).padStart(3, '0');
    let iso2 = countries.numericToAlpha2(numericCode)?.toUpperCase();

    if (!iso2 && geo.properties.name) {
      const allCountries = countries.getAlpha2Codes();
      iso2 = Object.keys(allCountries).find(
        code => countries.getName(code, "en")?.toLowerCase() === geo.properties.name.toLowerCase()
      );
    }

    if (iso2) {
      navigate(`/country/${iso2}`);
    }
  };

  return (
    <div className="simple-map-container">
      <h2 className="simple-map-title">
        Interactive World Map
      </h2>

      {/* Enhanced Tooltip */}
      {hoveredCountry && tooltipPos && (
        <div
          className="simple-map-tooltip"
          style={{
            left: tooltipPos.x + 15,
            top: tooltipPos.y + 15
          }}
        >
          <div className="simple-map-tooltip-header">
            {hoveredCountry.flag && (
              <img
                src={hoveredCountry.flag}
                alt={`${hoveredCountry.name} flag`}
                className="simple-map-tooltip-flag"
                onError={(e) => { e.currentTarget.style.display = 'none'; }}
              />
            )}
            <span className="simple-map-tooltip-name">
              {hoveredCountry.name}
            </span>
          </div>
          {hoveredCountry.capital && hoveredCountry.population !== undefined && (
            <div className="simple-map-tooltip-info">
              {hoveredCountry.capital} · {hoveredCountry.population}M people
            </div>
          )}
          {hoveredCountry.dishCount > 0 && (
            <div className="simple-map-tooltip-dishes">
              {hoveredCountry.dishCount} {hoveredCountry.dishCount === 1 ? 'dish' : 'dishes'}
            </div>
          )}
        </div>
      )}

      <ComposableMap
        className="simple-map-svg"
        projectionConfig={{
          scale: 147
        }}
      >
        <Geographies geography={geoUrl}>
          {({ geographies }) =>
            geographies.map((geo) => {
              // Get ISO2 for this geography to compare with hovered country
              const numericCode = String(geo.id).padStart(3, '0');
              let geoIso2 = countries.numericToAlpha2(numericCode)?.toUpperCase();

              if (!geoIso2 && geo.properties.name) {
                const allCountries = countries.getAlpha2Codes();
                geoIso2 = Object.keys(allCountries).find(
                  code => countries.getName(code, "en")?.toLowerCase() === geo.properties.name.toLowerCase()
                );
              }

              const isHovered = hoveredCountry?.iso2 === geoIso2;

              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={isHovered ? "#e8f5f3" : "#d1ddd9"}
                  stroke="#8fa9a3"
                  strokeWidth={0.5}
                  onMouseEnter={(event) => handleMouseEnter(geo, event)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  onClick={() => handleClick(geo)}
                  style={{
                    cursor: "pointer",
                    outline: "none"
                  }}
                />
              );
            })
          }
        </Geographies>
      </ComposableMap>
    </div>
  );
};
