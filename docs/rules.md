# Project Rules

## Product Rules

- StackSignal is free and open source.
- StackSignal has no monetization in the MVP.
- StackSignal has no authentication in the MVP.
- StackSignal has no AI in the MVP.
- StackSignal analyzes only public GitHub repositories.
- Every report is public.
- Every scoring rule must be transparent and documented.
- StackSignal is dark-mode only.
- StackSignal is designed for global developers.
- The product must be useful without requiring a user account.

## Technical Rules

- Use TanStack Start as the fullstack framework.
- Deploy to Cloudflare Workers.
- Use Cloudflare KV for report caching.
- Do not add a database in the MVP.
- Do not add server-only infrastructure outside Cloudflare.
- Keep scoring functions pure and testable.
- Keep GitHub API calls isolated inside shared/github.
- Keep cache logic isolated inside shared/cache.
- Use Zod for validation.
- Use TypeScript strict mode.
- Use Vitest for tests.

## Open Source Rules

- Keep documentation clear and contributor-friendly.
- Every feature should have tests when practical.
- Any scoring change must update docs/scoring.md.
- Any API change must update docs/api-contract.md.
- Any architecture change must update docs/architecture.md.
- Avoid hidden behavior.
- Avoid vendor lock-in where possible, except Cloudflare runtime decisions for MVP simplicity.

## UX Rules

- English-first UI.
- Dark-mode-only UI. Do not add alternate themes, theme toggles, system theme detection, or theme persistence.
- The landing page must explain value in less than 10 seconds.
- Report pages must be shareable.
- Badge snippets must be easy to copy.
- Scores must be explainable.
- Never shame maintainers or projects.
- Prefer neutral wording: "Needs Attention" instead of "Bad".
