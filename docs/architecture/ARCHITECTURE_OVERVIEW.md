# Architecture Overview

Dishcovery is a TypeScript React application served by Vite. The solution is organised to emphasise agent-driven business logic, modular UI composition, and layered safety.

## High-Level Design

- **Presentation Layer (`src/components`, `src/pages`)** renders the UI and handles routing. Pages orchestrate feature slices (Home, Country detail, future account features). The interactive map is delivered via `react-simple-maps` with zoomable groups.
- **Agent Layer (`src/agents`)** encapsulates decision logic such as national dish discovery and account/session management. Contracts are enforced with `zod` schemas to defend against malformed data.
- **Utility Hooks (`src/hooks`)** store reusable state machines (e.g., meal filters) decoupled from view frameworks.
- **Data Assets (`src/data`)** provide seed datasets and simplified geospatial shapes for the interactive map. These will later be backed by APIs (see `docs/architecture/DATA_API_PLAN.md`).
- **Authentication** is defined in `docs/architecture/AUTHENTICATION_STRATEGY.md`; a session agent will mediate identity-aware features.

## Routing

`react-router-dom` powers navigation:

- `/` – interactive world map with quick dish search.
- `/country/:iso2` – zoomed-in country view with meal type filtering.
- Future routes: `/account`, `/collections`, `/submit` to satisfy account and curation flows.

## State & Agents

- Agents expose idempotent methods (`run`, `suggestByQuery`, `getByCountry`) enabling composition across UI, tests, and future automation.
- The `SessionProvider` in `src/agents/session` wraps the app, offering a swap-friendly credential store for beta. When migrating to a hosted provider, replace the agent implementation without touching consumers.

## Build & Deployment

- Vite handles development (`npm run dev`) and production builds (`npm run build`).
- Vitest runs unit, integration, and regression suites.
- GitHub Actions CI (`.github/workflows/ci.yml`) ensures lint, type-check, and tests pass before merge.

## Extensibility Notes

- **Internationalisation** – wrap text with an i18n system before public launch.
- **Accessibility** – components include keyboard interaction for map paths; maintain WCAG AA compliance via Testing Library checks.
- **Scalability** – migrate datasets to an API layer (e.g., edge functions) with caching once content volume increases.
- **Data/API roadmap** – follow `docs/architecture/DATA_API_PLAN.md` for staged implementation.
