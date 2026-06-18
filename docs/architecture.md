# Architecture

StackSignal is a fullstack TanStack Start app deployed to Cloudflare Workers.

- `vite.config.ts` uses `tanstackStart()` before the React plugin.
- `src/router.tsx` creates the TanStack Router from `src/routeTree.gen.ts`.
- `src/routes/__root.tsx` owns the HTML document, metadata, stylesheet link, and route outlet.
- Route files declare TanStack file routes and keep request/response plumbing thin.
- `src/server.ts` adapts the Start request handler to Cloudflare's `fetch(request, env)` shape.
- `wrangler.jsonc` points at the Start server bundle in `dist/server/server.js`.

## Boundaries

- GitHub API logic is isolated in `src/shared/github`.
- Cloudflare KV access is abstracted in `src/shared/cache`.
- Scoring logic is pure and isolated in `src/features/scoring`.
- Repository analysis orchestration lives in `src/features/repository-analysis/lib`.
- Routes call feature/shared modules but do not own scoring, GitHub normalization, or cache behavior.

## State

The MVP has no auth, billing, AI, or database. It only reads public GitHub metadata. Cloudflare KV is an optional cache for generated public repository signal reports and is passed through the Start request context from the Worker environment as `STACKSIGNAL_KV`.

## Route Map

- `src/routes/index.tsx`: `GET /`
- `src/routes/methodology.tsx`: `GET /methodology`
- `src/routes/r.$owner.$repo.tsx`: `GET /r/:owner/:repo`
- `src/routes/api.analyze.ts`: `GET /api/analyze`, `POST /api/analyze`
- `src/routes/badge.$owner.$repo.ts`: `GET /badge/:owner/:repo`

## Source Layout

```txt
src/
  routes/
  features/
    repository-analysis/
    scoring/
  shared/
    cache/
    github/
    components/
    config/
    lib/
  styles/
  tests/
  types/
```
