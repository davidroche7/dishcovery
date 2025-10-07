# Repository Guidelines

## Project Structure & Module Organization

Source lives in `src/`, organised by domain: `components/` for UI, `pages/` for routed views, `agents/` for orchestration logic, and `hooks/` for reusable state. Data seeds and map assets live under `src/data/`. Tests mirror the structure in `tests/unit`, `tests/integration`, and `tests/regression`. Documentation sits in `docs/` with subfolders for architecture, security, testing, and agent playbooks.

## Build, Test, and Development Commands

- `npm run dev` – start Vite dev server at `http://localhost:5173`.
- `npm run build` – type-check and produce production artefacts in `dist/`.
- `npm run test` – run unit, integration, and regression suites sequentially.
- `npm run lint` – execute ESLint with security and accessibility rules.
- `npm run format` – apply Prettier defaults to the codebase.

## Coding Style & Naming Conventions

Use TypeScript with strict mode on. Components adopt PascalCase (`WorldMap.tsx`), hooks use camelCase prefixed with `use`, and agent files follow `camelCaseAgent.ts`. Styling relies on modular CSS files colocated with components. Maintain accessibility-first markup (semantic elements, aria attributes, keyboard handlers).

## Testing Guidelines

Vitest with Testing Library powers the suites. Unit tests cover agents and hooks with focused assertions; integration tests render components with routing context; regression tests store approved snapshots. Maintain ≥80% coverage for unit specs (enforced via `npm run test:coverage`). Name tests after the subject (`recipeDiscoveryAgent.test.ts`). Run all suites before opening a PR and attach the summary output.

## Commit & Pull Request Guidelines

Commits follow the conventional imperative style: `feat: add country filters`, `test: cover meal filters hook`. Keep commits scoped and describe user-facing impact. Pull requests must include a summary, linked issue, screenshots for UI changes, and note any security considerations or ADR updates. Ensure CI passes (lint, tests, build) prior to requesting review.

## Additional Notes

Review `docs/security/OWASP_GUARDRAILS.md` and `docs/architecture/ARCHITECTURE_OVERVIEW.md` before implementing new features. Align data work with `docs/architecture/DATA_API_PLAN.md` and identity-related changes with `docs/architecture/AUTHENTICATION_STRATEGY.md`. The provisional credential store lives in `src/agents/session`; keep it minimal so an external provider can replace it without touching UI contracts. Add decision records in `docs/architecture/decision-records/` when architecture shifts. Agents that handle account data must validate payloads with `zod` and log only non-sensitive metadata.
