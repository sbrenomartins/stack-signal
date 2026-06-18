# StackSignal Tasks

## Completed Harness

- [x] Initialize TanStack Start project.
- [x] Configure TypeScript strict mode.
- [x] Configure Tailwind CSS.
- [x] Configure Vitest.
- [x] Configure Cloudflare Workers deployment.
- [x] Configure Cloudflare KV binding.
- [x] Add GitHub Actions CI.
- [x] Add open-source repository files.
- [x] Create documentation files under `/docs`.
- [x] Implement GitHub URL parser and validation schema.
- [x] Define repository metrics and report types.
- [x] Implement pure scoring functions and risk flags.
- [x] Add tests for URL parsing, schema validation, scoring, risk flags, badge SVG generation, and core UI components.
- [x] Create landing, methodology, report, JSON API, and badge routes.
- [x] Isolate GitHub API logic in `shared/github`.
- [x] Isolate Cloudflare KV cache logic in `shared/cache`.
- [x] Add accessible share controls for report URLs.
- [x] Implement dark-mode-only UI tokens and global styles.
- [x] Update landing, methodology, report, and shared UI components to the dark-only restrained brutalist direction.
- [x] Document the dark-only UI decision in `docs/ui.md`, `docs/rules.md`, and `README.md`.
- [x] Rename and rebrand user-facing product references to StackSignal.
- [x] Rename runtime cache binding to `STACKSIGNAL_KV`.
- [x] Update badge SVG and README badge snippets to use StackSignal.

## Next Implementation Steps

- [ ] Add explicit route tests for `POST /api/analyze`, `GET /api/analyze`, and `GET /badge/:owner/:repo`.
- [ ] Add loading and error UI for report route failures.
- [ ] Add stale cache fallback when GitHub API fails after a cached report exists.
- [ ] Improve GitHub pagination for contributors, releases, commits, pull requests, and issues.
- [ ] Add OG metadata for shareable report pages.
- [ ] Add a methodology changelog when scoring weights change.

## Verified Scope Guardrails

- [x] Do not add authentication.
- [x] Do not add billing.
- [x] Do not add AI features.
- [x] Do not add a database.
- [x] Keep report generation deterministic and transparent.
