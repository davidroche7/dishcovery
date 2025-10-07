# Technical Upgrade Log

## Completed (Current Sprint)
- Upgraded `react-simple-maps` to v4 and refreshed D3 transitive dependencies to eliminate GHSA-36jr-mh4h-2g58. World map component now targets the new typings.
- Bumped Vite to v7.1.9 (with `@vitejs/plugin-react@5` and `vitest@2`) to pull in patched esbuild, removing GHSA-67mh-4wv8-2f99 from audit reports.
- Enabled React Router v7 future flags (`v7_startTransition`, `v7_relativeSplatPath`) inside `BrowserRouter` to quiet upcoming deprecation warnings.

## Pending
No outstanding technical upgrade items at this time. Update this log as new advisories or migrations arise.
