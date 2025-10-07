# Agent Playbook

Agents encapsulate Dishcovery's orchestration logic. Each agent is responsible for a cohesive workflow and exposes a predictable contract.

## Principles

- **Stateless by default** – agents operate on input arguments and return output without relying on hidden global state.
- **Schema enforcement** – all public agent responses must pass `zod` validation before returning.
- **Deterministic** – given the same input, an agent returns the same output (until real-time data sources are introduced).

## Anatomy

`src/agents/recipeDiscoveryAgent.ts` demonstrates the pattern:

- `name` and `description` aid observability.
- `run` handles generic input unions for automation.
- Specific helpers (`suggestByQuery`, `filterBySignals`) are exported for targeted consumers.

`src/agents/session/sessionAgent.ts` applies the same philosophy to authentication. The React-facing `SessionProvider` wraps the agent so UI code depends on a stable contract while the underlying auth provider remains swappable.

## Adding a New Agent

1. Create a schema in `src/agents/schemas`.
2. Implement the agent with a minimal public surface.
3. Write unit tests covering edge cases and failure modes.
4. Document the agent in this playbook and reference it in an ADR if it changes architecture.

## Security Considerations

- Validate external data at the boundary (API responses, user submissions).
- Guard against over-fetching by limiting results and sanitising strings before storage.
- Log only non-sensitive metadata about agent executions when telemetry is added.
