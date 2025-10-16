/**
 * Country Metadata - Dynamically generated from dish data
 * This combines dish data (single source of truth) with supplemental country info
 */

import { nationalDishes } from "./nationalDishes";
import { getCountryInfo, type CountryInfo } from "./countryInfo";

export type CountryMetadata = {
  iso2: string;
  name: string;
  capital: string;
  populationMillions: number;
  cuisineSummary: string;
  flag: {
    svgPath: string;
    alt: string;
    emojiFallback: string;
  };
};

/**
 * Generate cuisine summary from dish data
 * Takes the first 2-3 dish titles/summaries and creates a concise description
 */
function generateCuisineSummary(countryIso: string): string {
  const dishes = nationalDishes.filter(d => d.countryIso === countryIso);

  if (dishes.length === 0) {
    return "Explore authentic local cuisine and traditional recipes";
  }

  // Extract key food terms from dish titles and summaries
  const dishNames = dishes.slice(0, 3).map(d => d.title.toLowerCase());
  const keywords = new Set<string>();

  dishes.slice(0, 4).forEach(dish => {
    // Extract interesting words from summary
    const words = dish.summary.toLowerCase()
      .split(/[,\s]+/)
      .filter(w => w.length > 4 && !['with', 'from', 'served', 'traditional', 'popular'].includes(w));
    words.slice(0, 2).forEach(w => keywords.add(w));
  });

  const keywordList = Array.from(keywords).slice(0, 4).join(', ');

  if (keywordList) {
    return `Traditional flavors featuring ${keywordList} and regional specialties`;
  }

  return `Authentic cuisine with ${dishNames.slice(0, 2).join(', ')} and more local favorites`;
}

/**
 * Get flag emoji from ISO2 code
 * Converts ISO2 to regional indicator symbols
 */
function getFlagEmoji(iso2: string): string {
  const codePoints = iso2
    .toUpperCase()
    .split('')
    .map(char => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

/**
 * Generate metadata for a single country from dishes + country info
 */
function generateCountryMetadata(iso2: string): CountryMetadata | null {
  const info = getCountryInfo(iso2);
  if (!info) return null;

  return {
    iso2: info.iso2,
    name: info.name,
    capital: info.capital,
    populationMillions: info.populationMillions,
    cuisineSummary: generateCuisineSummary(iso2),
    flag: {
      svgPath: `/flags/${iso2.toLowerCase()}.svg`,
      alt: `Flag of ${info.name}`,
      emojiFallback: getFlagEmoji(iso2)
    }
  };
}

/**
 * Get all unique countries from dish data
 */
function getUniqueCountriesFromDishes(): string[] {
  const countries = new Set<string>();
  nationalDishes.forEach(dish => {
    countries.add(dish.countryIso);
  });
  return Array.from(countries).sort();
}

/**
 * Generate metadata for all countries that have dishes
 */
const countries: CountryMetadata[] = getUniqueCountriesFromDishes()
  .map(iso2 => generateCountryMetadata(iso2))
  .filter((metadata): metadata is CountryMetadata => metadata !== null);

const metadataByIso2 = new Map(countries.map((country) => [country.iso2, country]));

export const getCountryMetadata = (iso2: string): CountryMetadata | null =>
  metadataByIso2.get(iso2.toUpperCase()) ?? null;

export const listCountryMetadata = () => countries.slice();
