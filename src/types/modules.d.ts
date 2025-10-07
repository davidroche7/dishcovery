declare module "world-atlas/countries-110m.json" {
  const value: any;
  export default value;
}

declare module "world-atlas/countries-110m.json?url" {
  const value: string;
  export default value;
}

declare module "topojson-client" {
  export const feature: (topology: any, object: any) => any;
}

declare module "i18n-iso-countries" {
  const value: {
    registerLocale: (localeData: Record<string, unknown>) => void;
    getName: (iso2: string, language: string) => string | undefined;
    alpha3ToAlpha2: (iso3: string) => string | undefined;
    alpha2ToAlpha3?: (iso2: string) => string | undefined;
  };
  export default value;
}

declare module "i18n-iso-countries/langs/en.json" {
  const value: Record<string, unknown>;
  export default value;
}

declare module "d3-geo" {
  export const geoCentroid: (feature: any) => [number, number];
  export const geoEqualEarth: () => any;
  export const geoPath: (projection?: any) => (feature: any) => string | null;
}


declare module "react-simple-maps" {
  import type { ComponentType, SVGAttributes } from "react";
  import type { GeoProjection } from "d3-geo";
  import type { FeatureCollection } from "geojson";

  export type GeographyType = any;

  export type Position = {
    coordinates: [number, number];
    zoom: number;
  };

  export type GeographiesChildrenProps = {
    geographies: GeographyType[];
  };

  export interface GeographyProps extends SVGAttributes<SVGPathElement> {
    geography: GeographyType;
  }

  export interface ZoomableGroupProps {
    center?: [number, number];
    zoom?: number;
    minZoom?: number;
    maxZoom?: number;
    translateExtent?: [[number, number], [number, number]];
    onMoveEnd?: (position: Position) => void;
  }

  export interface ComposableMapProps {
    projection?: "geoEqualEarth" | GeoProjection;
    projectionConfig?: Record<string, unknown>;
    width?: number;
    height?: number;
    className?: string;
  }

  export const ComposableMap: ComponentType<ComposableMapProps & { children?: React.ReactNode }>;
  export const Geographies: ComponentType<{
    geography: string | Record<string, unknown> | FeatureCollection;
    children: (props: GeographiesChildrenProps) => React.ReactNode;
  }>;
  export const Geography: ComponentType<GeographyProps>;
  export const ZoomableGroup: ComponentType<ZoomableGroupProps & { children?: React.ReactNode }>;
}
