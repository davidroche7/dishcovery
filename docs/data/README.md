# Data Curation

National dish content is curated from public sources such as nationaldishes.org, worldfood.guide, and Wikipedia. To rebuild the dataset:

1. Collect dish entries in `docs/data/national-dishes.json` using the shape below.
2. Run `npm run sync:dishes` to generate `src/data/nationalDishes.ts`.
3. Commit the updated TypeScript file alongside a changelog or ADR if the sourcing strategy changes.

```json
[
  {
    "id": "it-pizza-margherita",
    "title": "Pizza Margherita",
    "cuisine": "Italian",
    "countryIso": "IT",
    "summary": "Wood-fired flatbread ...",
    "history": "Named after ...",
    "recipeUrl": "https://www.nationaldishes.org/italy/pizza-margherita/",
    "sources": [
      "https://www.nationaldishes.org/italy/pizza-margherita/",
      "https://en.wikipedia.org/wiki/Pizza_Margherita"
    ],
    "signals": ["main", "vegetarian"]
  }
]
```

> Keep URLs canonical (https) so downstream tooling can extract domain names for attribution.
