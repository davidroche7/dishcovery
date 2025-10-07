# OWASP Guardrails

Dishcovery follows the OWASP Top 10 2021 categories as baseline controls. Contributors must validate these guardrails before merging feature work.

## A01: Broken Access Control

- All future authenticated routes must verify session context in `src/agents/session`.
- Server APIs (when introduced) must enforce authorisation per-user and per-resource.
- Prefer positive allow-lists over deny-lists when handling country codes or recipe identifiers.

## A02: Cryptographic Failures

- Store credentials and secrets in `.env.local` (never committed).
- Use HTTPS-only endpoints for recipe submissions; enforce TLS by default in deployment manifests.
- When generating signed URLs for photos, apply expiring tokens (≤15 minutes).

## A03: Injection

- Validate external inputs with `zod` schemas under `src/agents/schemas`.
- Escape dynamic content in templates; React already escapes HTML but double-check when embedding third-party data.
- Parameterise queries when a backing API is introduced (no string concatenation).

## A05: Security Misconfiguration

- Harden HTTP headers (Content-Security-Policy, X-Frame-Options) via build/deployment config.
- Keep dependencies patched; run `npm audit` monthly and after major releases.

## A07: Identification & Authentication Failures

- Integrate authentication through a vetted provider (e.g., Auth0) leveraging PKCE.
- Rate-limit login and sign-up endpoints (back-end responsibility).
- Beta note: the current local credential store is for development only; migrate to a managed provider before production deploys.

## A08: Software and Data Integrity Failures

- Sign build artifacts in CI when distributing static assets.
- Enforce branch protection to mandate CI success before merge.

## Verification

- Run `npm run lint` to catch insecure patterns (via `eslint-plugin-security`).
- Execute `npm run test` including integration suites to detect regression in access flows.
