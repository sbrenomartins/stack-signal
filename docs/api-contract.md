# API Contract

StackSignal exposes public, unauthenticated routes only. Report pages and badges are shareable by URL.

## `GET /`

Renders the English-first landing page with repository URL input, examples, methodology link, and GitHub project link.

## `GET /methodology`

Renders the public scoring methodology page.

## `GET /r/:owner/:repo`

Renders a public repository signal report page. The route loads report data through a TanStack Start server function and falls back to deterministic mock data if GitHub is unavailable.

## `POST /api/analyze`

Validates a GitHub repository URL and returns the canonical report URL.

Request:

```json
{ "url": "https://github.com/facebook/react" }
```

Response:

```json
{ "owner": "facebook", "repo": "react", "reportUrl": "/r/facebook/react" }
```

Validation failure:

```json
{ "error": "Enter a public GitHub repository URL." }
```

## `GET /api/analyze?owner=:owner&repo=:repo`

Returns the JSON repository report used by clients and tests.

Missing parameters:

```json
{ "error": "owner and repo are required." }
```

## `GET /badge/:owner/:repo`

Returns an SVG badge for the repository score. Badge text uses the `StackSignal | Healthy 92` pattern, with the status and score changing per report.

Headers:

```txt
content-type: image/svg+xml; charset=utf-8
cache-control: public, max-age=3600
```
