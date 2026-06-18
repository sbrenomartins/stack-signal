# Stack

- TanStack Start for the fullstack application and server routes
- React for UI
- TypeScript for static contracts
- Cloudflare Workers for runtime
- Cloudflare KV for report cache
- Tailwind CSS for styling
- Zod for request and environment validation
- Vitest and Testing Library for tests
- GitHub REST API for repository metrics

Conventions: keep feature code under `src/features`, platform integrations under `src/shared`, and route entry points under `src/routes`.

## Environment

- `APP_URL`: public origin for absolute report and badge links.
- `NODE_ENV`: `development`, `test`, or `production`.
- `GITHUB_TOKEN`: optional token for higher GitHub API limits. Configure production secrets through Cloudflare Workers secrets.
- `STACKSIGNAL_KV`: Cloudflare KV binding for report caching.
- `REPORT_CACHE_TTL_SECONDS`: report cache TTL. Default: `21600`.
- `BADGE_CACHE_TTL_SECONDS`: badge cache header TTL. Default: `3600`.
- `USE_MOCK_GITHUB`: `true` to force deterministic mock GitHub data.
- `DISABLE_CACHE`: `true` to bypass KV reads and writes.
