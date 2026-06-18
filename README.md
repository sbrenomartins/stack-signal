# StackSignal

StackSignal is a free, open-source developer tool that analyzes public GitHub repositories and surfaces transparent health signals about activity, maintenance, releases, community, and repository quality.

## Why It Exists

Open-source dependency decisions often happen with incomplete signals. StackSignal turns public repository metadata into deterministic, transparent project signals that can be shared, linked, and embedded as a README badge.

## Features

- Public repository signal reports
- Deterministic scoring with documented weights
- Dark-mode-only developer tool UI
- No login, billing, database, or AI
- Shareable report URLs
- SVG README badges
- Cloudflare-native deployment target
- Optional `GITHUB_TOKEN` for higher GitHub API rate limits

## Tech Stack

TanStack Start, React, TypeScript, Cloudflare Workers, Cloudflare KV, Tailwind CSS, Zod, Vitest, and the GitHub REST API.

## Local Development

```sh
npm install
npm run dev
```

Open `http://localhost:5173`.

## Environment Variables

- `GITHUB_TOKEN`: optional GitHub token for higher API limits.
- `APP_URL`: public origin used for absolute report and badge links.
- `STACKSIGNAL_KV`: Cloudflare KV binding for report caching.
- `REPORT_CACHE_TTL_SECONDS`: report cache TTL, defaults to `21600`.
- `BADGE_CACHE_TTL_SECONDS`: badge cache header TTL, defaults to `3600`.
- `USE_MOCK_GITHUB`: set to `true` for deterministic mock reports.
- `DISABLE_CACHE`: set to `true` to bypass KV reads and writes.

Copy `.env.example` for local configuration. `GITHUB_TOKEN` is optional; production secrets should be configured through Cloudflare Workers secrets.

README badge format:

```md
[![StackSignal](https://stacksignal.dev/badge/owner/repo)](https://stacksignal.dev/r/owner/repo)
```

## Testing

```sh
npm run typecheck
npm run lint
npm run test
npm run build
```

## Scoring Methodology Summary

The overall score is weighted from five pure subscores:

```txt
activityScore * 0.30
+ maintenanceScore * 0.25
+ communityScore * 0.20
+ releaseScore * 0.15
+ repositoryScore * 0.10
```

Statuses: Excellent, Healthy, Needs Attention, Risky, and Inactive.

## Contributing

Read `docs/contributing.md`, `docs/rules.md`, and `docs/scoring.md` before opening a pull request. Keep changes deterministic, documented, and friendly to first-time contributors.

## License

MIT.

## Roadmap

- Harden TanStack Start server deployment on Cloudflare Workers
- Add live report caching in Cloudflare KV
- Improve GitHub pagination for contributor and release metrics
- Add badge customization
- Publish methodology changelog
