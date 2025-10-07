# ADR 0001: Core Stack and Application Skeleton

- **Date**: 2024-05-29
- **Status**: Accepted

## Context

Dishcovery requires an interactive web experience with fast feedback loops, agent-driven logic, OWASP-aligned safeguards, and full TDD support.

## Decision

- Adopt **Vite + React + TypeScript** for the frontend to balance developer experience, ecosystem maturity, and SSR-readiness.
- Use **Vitest** with Testing Library to enable fast unit, integration, and regression suites under a unified runner.
- Introduce an **agent layer** (`src/agents`) to house orchestration logic independent of UI, enabling automation and future multi-channel reuse.
- Wire **ESLint (with security plugin) + Prettier** for consistent, secure coding standards.

## Consequences

- Developers benefit from familiar React patterns while being nudged towards modular agent design.
- The project is ready for incremental addition of authentication and storage layers without restructuring the codebase.
- TypeScript enforcement reduces runtime errors but requires type discipline; documentation and lint tooling mitigate the learning curve.
