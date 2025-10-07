# Testing Strategy

Dishcovery applies test-driven development across unit, integration, and regression scopes. All new work must add or update tests before code review.

## Unit Tests

- Location: `tests/unit`
- Purpose: Validate agents, hooks, and pure utilities in isolation.
- Tooling: Vitest + Testing Library hooks utilities.
- Coverage target: ≥80% lines/functions, enforced via `npm run test:coverage`.

## Integration Tests

- Location: `tests/integration`
- Purpose: Exercise React components with routing and shared state.
- Use `@testing-library/react` with `BrowserRouter` wrappers.
- Mock only external boundaries (e.g., map rendering) to keep tests resilient.
- Session-aware tests can register via `sessionAgent` to populate the local credential store before rendering components.

## Regression Tests

- Location: `tests/regression`
- Purpose: Snapshot critical UI flows (e.g., world map, home search) to catch layout regressions.
- Update snapshots intentionally with `UPDATE_SNAPSHOTS=true npm run test:regression`.

## Continuous Integration

- GitHub Actions pipeline runs linting, type-checking, and all test suites on pull requests.
- Pull requests must include evidence of test execution (paste terminal summary or link CI run).

## Workflow

1. Start with a failing test describing the new behaviour.
2. Implement the minimum code to make the test pass.
3. Refactor while keeping tests green.
4. Document the change (ADR, security notes) if architecture is affected.
