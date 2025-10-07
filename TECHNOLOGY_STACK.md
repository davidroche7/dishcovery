# Technology Stack Specification

Dishcovery is delivered as a client-side React application powered by Vite. The stack is tuned for fast feedback loops, strong type guarantees, and an agent-centric domain layer.

## Runtime & Build
- **React 18 + TypeScript** – component model with strict typing across the codebase.
- **Vite 7** – lightning-fast dev server, modern bundling, and first-class TypeScript support.
- **React Router v6** – declarative routing for the SPA entry point.
- **ES Module output** – project configured with `"type": "module"` for consistent imports.

## Styling & Design System
- **Tailwind utility classes** – applied through class-variance-authority helpers for components such as buttons and spinners.
- **Custom CSS modules** – page-level styling (`src/pages/**/*.css`) delivers the dark, agent-themed shell.
- **Tailwind Merge + clsx** – deterministic class composition and conflict resolution.

## Domain & Data Layer
- **Agent architecture (`src/agents`)** – orchestration logic for recipe discovery and session management lives outside the UI.
- **Zod validation** – runtime schemas enforce data contracts when seeding dishes or processing credentials.
- **Generated datasets** – `scripts/sync-dishes.ts` regenerates `src/data/nationalDishes.ts` from curated JSON content.
- **i18n ISO lookups** – `i18n-iso-countries` normalises country labels and ISO codes for map navigation.

## User Experience Enhancements
- **React Simple Maps + D3 scale** – interactive world map rendering with zoom support and density-driven colouring.
- **Framer Motion** – lightweight animation primitives for loading overlays and transitions.
- **React Query (TanStack)** – foundation for future remote data access; currently powers mock country hooks.

## Testing & Quality
- **Vitest** – unified runner with tailored configs for unit, integration, and regression suites.
- **React Testing Library** – DOM-focused assertions for pages and hooks.
- **Snapshot regression** – protects key UI layouts under `tests/regression`.
- **ESLint + Prettier** – linting uses TypeScript, React, accessibility, and security plugins; formatting enforced via Prettier.

## Tooling & Developer Experience
- **Path aliases** – defined in `config/aliases.ts` to simplify module imports.
- **Tailwind toolchain** – `postcss.config.cjs` wires Tailwind and Autoprefixer into Vite builds.
- **tsx / ts-node** – run TypeScript scripts (e.g., data sync) without manual compilation.
- **GitHub Actions** – CI expects lint, test (all suites), and build commands to succeed on every push/PR.

## Deployment Outlook
- **Static asset ready** – Vite build outputs can be hosted via any static provider (e.g., Vercel, Netlify, Cloudflare Pages).
- **Environment management** – `.env.local` seeds local secrets; production credentials should live in managed secret stores.
- **Future integrations** – documents under `docs/architecture/` outline the roadmap for API adoption, authentication providers, and observability.
