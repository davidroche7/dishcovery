import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from "react";
import { useNavigate } from "react-router-dom";
import isoCountries from "i18n-iso-countries";
import enLocale from "i18n-iso-countries/langs/en.json";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ComposableMap,
  Geographies,
  Geography,
  ZoomableGroup,
  type Position
} from "react-simple-maps";
import { scaleLinear } from "d3-scale";
import { geoCentroid, geoEqualEarth, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import worldAtlas from "world-atlas/countries-110m.json";
import type { FeatureCollection } from "geojson";
import { countryRecipes } from "@agents/data/countries";
import { getCountryMetadata, type CountryMetadata } from "@data/countryMetadata";
import { cn } from "@lib/utils";
import "./WorldMap.css";

isoCountries.registerLocale(enLocale);

const MAP_WIDTH = 1200;
const MAP_HEIGHT = 640;
type MapCountryInfo = {
  iso2: string;
  dishCount: number;
};

type TooltipState =
  | {
      iso2: string;
      position: { x: number; y: number };
    }
  | null;

type SelectedCountryState =
  | {
      iso2: string;
      metadata: CountryMetadata;
      feature: any;
      cardAnchor: { x: number; y: number };
    }
  | null;

const toIso2 = (iso3: string) => isoCountries.alpha3ToAlpha2(iso3)?.toUpperCase() ?? null;

const projection = geoEqualEarth()
  .translate([MAP_WIDTH / 2, MAP_HEIGHT / 2])
  .scale(220)
  .center([0, 15]);

const generateDishCounts = (): Map<string, MapCountryInfo> => {
  const totals = new Map<string, MapCountryInfo>();

  countryRecipes.forEach((entry) => {
    totals.set(entry.iso2.toUpperCase(), {
      iso2: entry.iso2.toUpperCase(),
      dishCount: entry.dishes.length
    });
  });

  return totals;
};

const dishCounts = generateDishCounts();

const maxDishCount =
  dishCounts.size > 0
    ? Math.max(...Array.from(dishCounts.values()).map((entry) => entry.dishCount))
    : 1;

const colorScale = scaleLinear<string>()
  .domain([1, maxDishCount])
  .range(["#0c3633", "#59c7b4"]);

const focusableCountries = Array.from(dishCounts.keys());

export const WorldMap = ({ className }: { className?: string }) => {
  const navigate = useNavigate();
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const featuresRef = useRef<Map<string, any>>(new Map());

  const [position, setPosition] = useState<Position>({
    coordinates: [0, 10],
    zoom: 1
  });

  const [tooltip, setTooltip] = useState<TooltipState>(null);
  const [hoveredIso, setHoveredIso] = useState<string | null>(null);
  const [focusedIso, setFocusedIso] = useState<string | null>(null);
  const worldFeatureCollection = feature(worldAtlas as any, (worldAtlas as any).objects.countries) as FeatureCollection;
  const [selectedCountry, setSelectedCountry] = useState<SelectedCountryState>(null);
  const [hasMapData] = useState<boolean>(true);

  const [containerRect, setContainerRect] = useState<{ width: number; height: number }>({
    width: MAP_WIDTH,
    height: MAP_HEIGHT
  });

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!focusedIso || !mapContainerRef.current) {
      return;
    }
    const element = mapContainerRef.current.querySelector<SVGPathElement>(
      `[data-iso='${focusedIso}']`
    );
    element?.focus();
  }, [focusedIso]);

  useEffect(() => {
    const updateRect = () => {
      if (!mapContainerRef.current) return;
      const rect = mapContainerRef.current.getBoundingClientRect();
      setContainerRect({ width: rect.width, height: rect.height });
    };

    updateRect();
    window.addEventListener("resize", updateRect);
    return () => window.removeEventListener("resize", updateRect);
  }, []);


  const analyticsTrack = useCallback((eventName: string, payload: Record<string, unknown>) => {
    // Replace with production analytics integration when ready.
    console.debug(`[analytics] ${eventName}`, payload);
  }, []);

  const updateTooltip = useCallback(
    (iso2: string, event: { clientX: number; clientY: number }) => {
      if (!mapContainerRef.current) {
        setTooltip(null);
        return;
      }

      const rect = mapContainerRef.current.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const clampedX = Math.min(Math.max(16, x), rect.width - 16);
      const clampedY = Math.min(Math.max(16, y), rect.height - 16);

      setTooltip({ iso2, position: { x: clampedX, y: clampedY } });
    },
    []
  );

  const projectToContainer = useCallback(
    (coordinates: [number, number]) => {
      const [rawX, rawY] = projection(coordinates) ?? [MAP_WIDTH / 2, MAP_HEIGHT / 2];
      const scaleX = containerRect.width / MAP_WIDTH;
      const scaleY = containerRect.height / MAP_HEIGHT;
      return {
        x: rawX * scaleX,
        y: rawY * scaleY
      };
    },
    [containerRect.width, containerRect.height]
  );

  const closeCard = useCallback(() => {
    setSelectedCountry(null);
    setFocusedIso(null);
    analyticsTrack("card_close", {});
  }, [analyticsTrack]);

  useEffect(() => {
    if (!selectedCountry) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeCard();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCountry, closeCard]);

  const selectCountry = useCallback(
    (iso2: string, feature: any, trigger: "click" | "keyboard" | "random") => {
      const metadata = getCountryMetadata(iso2);
      if (!metadata) {
        return;
      }

      const centroid = geoCentroid(feature);
      const rawAnchor = projectToContainer(centroid as [number, number]);
      const clampedAnchor = {
        x: Math.min(Math.max(140, rawAnchor.x), containerRect.width - 140),
        y: Math.min(Math.max(150, rawAnchor.y), containerRect.height - 140)
      };

      setSelectedCountry({
        iso2,
        metadata,
        feature,
        cardAnchor: clampedAnchor
      });

      setFocusedIso(iso2);

      analyticsTrack("country_select", {
        iso2,
        method: trigger
      });
    },
    [analyticsTrack, containerRect.height, containerRect.width, projectToContainer]
  );

  const handleRandomSelect = useCallback(() => {
    const availableIsoCodes = Array.from(featuresRef.current.keys());
    if (availableIsoCodes.length === 0) return;

    const iso2 =
      availableIsoCodes[Math.floor(Math.random() * availableIsoCodes.length)] ?? availableIsoCodes[0];
    const feature = featuresRef.current.get(iso2);
    if (!feature) {
      return;
    }

    const centroid = geoCentroid(feature);
    setPosition({
      coordinates: centroid as [number, number],
      zoom: prefersReducedMotion ? 1 : 1.8
    });

    selectCountry(iso2, feature, "random");
    setFocusedIso(iso2);

    analyticsTrack("random_select", {
      iso2
    });
  }, [analyticsTrack, prefersReducedMotion, selectCountry]);

  const focusNextCountry = useCallback(
    (direction: 1 | -1) => {
      if (focusableCountries.length === 0) {
        return;
      }

      const currentIndex = focusedIso
        ? focusableCountries.findIndex((code) => code === focusedIso)
        : -1;
      const nextIndex = (currentIndex + direction + focusableCountries.length) % focusableCountries.length;
      setFocusedIso(focusableCountries[nextIndex]);
    },
    [focusedIso]
  );

  const renderTooltip = () => {
    if (!tooltip) return null;

    const metadata = getCountryMetadata(tooltip.iso2);
    if (!metadata) return null;

    const dishInfo = dishCounts.get(tooltip.iso2);
    const dishCount = dishInfo?.dishCount ?? 0;

    const content = (
      <div className="map-tooltip__card" role="status">
        <img
          src={metadata.flag.svgPath}
          alt={metadata.flag.alt}
          className="map-tooltip__flag"
          onError={(event) => {
            (event.currentTarget as HTMLImageElement).style.display = "none";
          }}
        />
        <div className="map-tooltip__text">
          <span className="map-tooltip__country">{metadata.name}</span>
          <span className="map-tooltip__hook">{metadata.cuisineSummary}</span>
          <span className="map-tooltip__stats">
            {metadata.populationMillions}M people · {dishCount} {dishCount === 1 ? 'dish' : 'dishes'}
          </span>
        </div>
      </div>
    );

    return (
      <motion.div
        className="map-tooltip"
        initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.18, ease: [0.4, 0, 0.2, 1] }
        }
        style={{
          left: tooltip.position.x,
          top: tooltip.position.y
        }}
      >
        {content}
      </motion.div>
    );
  };

  const renderSelectedCard = () => {
    if (!selectedCountry) return null;

    const { feature, metadata, cardAnchor, iso2 } = selectedCountry;
    const localProjection = geoEqualEarth().fitSize([220, 160], feature);
    const silhouettePath = geoPath(localProjection)(feature);

    return (
      <motion.div
        className="map-card"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
        animate={
          prefersReducedMotion
            ? { opacity: 1 }
            : { opacity: 1, y: 0, scale: 1 }
        }
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
        transition={
          prefersReducedMotion
            ? { duration: 0 }
            : { duration: 0.26, ease: [0.33, 1, 0.68, 1] }
        }
        style={{
          left: cardAnchor.x,
          top: cardAnchor.y
        }}
        role="dialog"
        aria-modal="false"
        aria-labelledby={`country-card-${iso2}`}
      >
        <div className="map-card__pointer" />
        <header className="map-card__header">
          <img
            src={metadata.flag.svgPath}
            alt={metadata.flag.alt}
            className="map-card__flag"
            onError={(event) => {
              const element = event.currentTarget as HTMLImageElement;
              element.style.display = "none";
            }}
          />
          <div>
            <h2 id={`country-card-${iso2}`} className="map-card__title">
              {metadata.name}
            </h2>
            <p className="map-card__subtitle">
              {metadata.capital} · {metadata.populationMillions}M people
            </p>
          </div>
        </header>
        <div className="map-card__silhouette" aria-hidden="true">
          {silhouettePath ? (
            <svg viewBox="0 0 220 160">
              <path d={silhouettePath} />
            </svg>
          ) : null}
        </div>
        <p className="map-card__summary">{metadata.cuisineSummary}</p>
        <div className="map-card__actions">
          <button
            type="button"
            className="map-card__cta"
            onClick={() => navigate(`/country/${iso2}`)}
          >
            Explore national dishes
          </button>
          <button
            type="button"
            className="map-card__dismiss"
            onClick={closeCard}
          >
            Close
          </button>
        </div>
      </motion.div>
    );
  };

  return (
    <div className={cn("world-map__wrapper", className)}>
      <div
        ref={mapContainerRef}
        className={cn("world-map__canvas", selectedCountry && "world-map__canvas--dimmed")}
      >
        {!hasMapData && (
          <div className="world-map__status" role="status">
            <div className="world-map__status-card">
              <p>Loading world map data…</p>
            </div>
          </div>
        )}

        <motion.button
          type="button"
          className="world-map__random"
          onClick={handleRandomSelect}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.05 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
          aria-label="Surprise me with a country"
        >
          Surprise me
        </motion.button>

        <ComposableMap
          projection="geoEqualEarth"
          projectionConfig={{ scale: 220, center: [0, 15] }}
          width={MAP_WIDTH}
          height={MAP_HEIGHT}
          className="world-map__svg"
        >
          <ZoomableGroup
            zoom={position.zoom}
            center={position.coordinates}
            onMoveEnd={(value) => setPosition(value)}
            minZoom={0.9}
            maxZoom={3}
            translateExtent={[
              [-MAP_WIDTH, -MAP_HEIGHT],
              [MAP_WIDTH * 2, MAP_HEIGHT * 2]
            ]}
          >
            <Geographies geography={worldFeatureCollection}>
              {({ geographies }) => {
                const featuresMap = new Map<string, any>();
                geographies.forEach((geo) => {
                  const iso3 =
                    (geo.properties && (geo.properties.ISO_A3 || geo.properties.ADM0_A3)) ||
                    (typeof geo.id === "string" ? geo.id : undefined);
                  const iso2 = iso3 && toIso2(iso3);
                  if (iso2) {
                    featuresMap.set(iso2, geo);
                  }
                });

                featuresRef.current = featuresMap;

                return geographies.map((geo) => {
                  const iso3 =
                    (geo.properties && (geo.properties.ISO_A3 || geo.properties.ADM0_A3)) ||
                    (typeof geo.id === "string" ? geo.id : undefined);
                  const iso2 = iso3 && toIso2(iso3);
                  if (!iso2) {
                    return null;
                  }

                  const metadata = getCountryMetadata(iso2);
                  const dishInfo = dishCounts.get(iso2);
                  const isHovered = hoveredIso === iso2 || focusedIso === iso2;
                  const isSelected = selectedCountry?.iso2 === iso2;

                  const fillColor = dishInfo ? colorScale(dishInfo.dishCount || 1) : "#1b3a38";

                  const ariaLabel = metadata
                    ? `${metadata.name} — explore national dishes`
                    : isoCountries.getName(iso2, "en") ?? iso2;

                  const handleActivate = () => {
                    setPosition({
                      coordinates: geoCentroid(geo) as [number, number],
                      zoom: prefersReducedMotion ? 1 : 1.6
                    });
                    selectCountry(iso2, geo, "click");
                  };

                  const handleKeyDown = (event: ReactKeyboardEvent<SVGPathElement>) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      const trigger = "keyboard";
                      setPosition({
                        coordinates: geoCentroid(geo) as [number, number],
                        zoom: prefersReducedMotion ? 1 : 1.6
                      });
                      selectCountry(iso2, geo, trigger);
                    } else if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                      event.preventDefault();
                      focusNextCountry(1);
                    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                      event.preventDefault();
                      focusNextCountry(-1);
                    }
                  };

                  return (
                    <Geography
                      key={geo.rsmKey}
                      geography={geo}
                      data-iso={iso2}
                      tabIndex={0}
                      role="button"
                      aria-pressed={isSelected}
                      aria-label={ariaLabel}
                      className={cn(
                        "world-map__country",
                        isHovered && "world-map__country--hovered",
                        isSelected && "world-map__country--selected"
                      )}
                      onMouseEnter={(event) => {
                        setHoveredIso(iso2);
                        updateTooltip(iso2, event);
                        analyticsTrack("country_hover", {
                          iso2,
                          method: "mouse"
                        });
                      }}
                      onMouseMove={(event) => updateTooltip(iso2, event)}
                      onMouseLeave={() => {
                        setHoveredIso(null);
                        setTooltip(null);
                      }}
                      onFocus={() => {
                        setFocusedIso(iso2);
                        const centroid = geoCentroid(geo);
                        const anchor = projectToContainer(centroid as [number, number]);
                        setTooltip({
                          iso2,
                          position: anchor
                        });
                        analyticsTrack("country_hover", {
                          iso2,
                          method: "keyboard"
                        });
                      }}
                      onBlur={() => {
                        setFocusedIso(null);
                        setTooltip(null);
                      }}
                      onClick={() => handleActivate()}
                      onKeyDown={handleKeyDown}
                      style={{
                        default: { fill: fillColor },
                        hover: { fill: fillColor },
                        pressed: { fill: fillColor }
                      } as any}
                    />
                  );
                });
              }}
            </Geographies>
          </ZoomableGroup>
        </ComposableMap>

        <AnimatePresence>{renderTooltip()}</AnimatePresence>
        <AnimatePresence>{renderSelectedCard()}</AnimatePresence>
      </div>
    </div>
  );
};

export default WorldMap;
