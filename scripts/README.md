# Scripts

Automation scripts (e.g., data importers, linters, generators) belong here. Add TypeScript files and reference them from package.json or CI as needed.

## Available Scripts

- `sync-dishes.ts` – consumes `docs/data/national-dishes.json`, validates entries with the shared `recipeSuggestionSchema`, and regenerates `src/data/nationalDishes.ts`. Run via `npm run sync:dishes` after updating source content.
