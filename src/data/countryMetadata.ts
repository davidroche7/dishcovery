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

const roundPopulation = (value: number) => Math.round(value * 10) / 10;

const countries: CountryMetadata[] = [
  {
    iso2: "IT",
    name: "Italy",
    capital: "Rome",
    populationMillions: roundPopulation(59.11),
    cuisineSummary: "Regional trattoria classics from Piemonte to Sicily, bright with herbs and olive oil.",
    flag: {
      svgPath: "/flags/it.svg",
      alt: "Flag of Italy",
      emojiFallback: "🇮🇹"
    }
  },
  {
    iso2: "IN",
    name: "India",
    capital: "New Delhi",
    populationMillions: roundPopulation(1417.2),
    cuisineSummary: "Layered spice, slow-cooked curries, and vibrant street food from coast to Himalaya.",
    flag: {
      svgPath: "/flags/in.svg",
      alt: "Flag of India",
      emojiFallback: "🇮🇳"
    }
  },
  {
    iso2: "JP",
    name: "Japan",
    capital: "Tokyo",
    populationMillions: roundPopulation(124.8),
    cuisineSummary: "Seasonal precision—from sashimi to ramen broths—anchored in umami-rich techniques.",
    flag: {
      svgPath: "/flags/jp.svg",
      alt: "Flag of Japan",
      emojiFallback: "🇯🇵"
    }
  },
  {
    iso2: "FR",
    name: "France",
    capital: "Paris",
    populationMillions: roundPopulation(68.0),
    cuisineSummary: "Bistro comfort and haute finesse, butter-forward with market-driven produce.",
    flag: {
      svgPath: "/flags/fr.svg",
      alt: "Flag of France",
      emojiFallback: "🇫🇷"
    }
  },
  {
    iso2: "ET",
    name: "Ethiopia",
    capital: "Addis Ababa",
    populationMillions: roundPopulation(126.5),
    cuisineSummary: "Injera feasts layered with berbere heat, lentils, and rich spiced stews.",
    flag: {
      svgPath: "/flags/et.svg",
      alt: "Flag of Ethiopia",
      emojiFallback: "🇪🇹"
    }
  },
  {
    iso2: "MX",
    name: "Mexico",
    capital: "Mexico City",
    populationMillions: roundPopulation(128.9),
    cuisineSummary: "Corn masa, chile depth, and citrus brightness spanning coast to highland.",
    flag: {
      svgPath: "/flags/mx.svg",
      alt: "Flag of Mexico",
      emojiFallback: "🇲🇽"
    }
  },
  {
    iso2: "TH",
    name: "Thailand",
    capital: "Bangkok",
    populationMillions: roundPopulation(71.8),
    cuisineSummary: "Sweet-sour-salty balance in brothy noodles, curries, and wok-seared street fare.",
    flag: {
      svgPath: "/flags/th.svg",
      alt: "Flag of Thailand",
      emojiFallback: "🇹🇭"
    }
  },
  {
    iso2: "BR",
    name: "Brazil",
    capital: "Brasília",
    populationMillions: roundPopulation(214.3),
    cuisineSummary: "Amazonian abundance meets Afro-Portuguese comfort in stews, grills, and tropical fruit.",
    flag: {
      svgPath: "/flags/br.svg",
      alt: "Flag of Brazil",
      emojiFallback: "🇧🇷"
    }
  },
  {
    iso2: "ES",
    name: "Spain",
    capital: "Madrid",
    populationMillions: roundPopulation(47.5),
    cuisineSummary: "Tapas culture, coastal paellas, and slow coccidos celebrating olive oil and saffron.",
    flag: {
      svgPath: "/flags/es.svg",
      alt: "Flag of Spain",
      emojiFallback: "🇪🇸"
    }
  },
  {
    iso2: "US",
    name: "United States",
    capital: "Washington, D.C.",
    populationMillions: roundPopulation(332.9),
    cuisineSummary: "Regional mash-ups—from barbecue smokehouses to coastal seafood and farm-to-table.",
    flag: {
      svgPath: "/flags/us.svg",
      alt: "Flag of the United States",
      emojiFallback: "🇺🇸"
    }
  }
];

const metadataByIso2 = new Map(countries.map((country) => [country.iso2, country]));

export const getCountryMetadata = (iso2: string): CountryMetadata | null =>
  metadataByIso2.get(iso2.toUpperCase()) ?? null;

export const listCountryMetadata = () => countries.slice();
