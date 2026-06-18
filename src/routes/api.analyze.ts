import { createFileRoute } from '@tanstack/react-router'
import { analyzeRepository } from '../features/repository-analysis/lib/analyze-repository'
import { parseGitHubUrl } from '../features/repository-analysis/lib/parse-github-url'
import { repositoryUrlSchema } from '../features/repository-analysis/schemas/repository-url.schema'
import { parseEnv } from '../shared/config/env'

async function postAnalyze(request: Request): Promise<Response> {
  const body = await request.json()
  const parsed = repositoryUrlSchema.safeParse(body)
  if (!parsed.success) {
    return Response.json({ error: parsed.error.issues[0]?.message ?? 'Invalid repository URL.' }, { status: 400 })
  }

  const { owner, repo } = parseGitHubUrl(parsed.data.url)
  return Response.json({ owner, repo, reportUrl: `/r/${owner}/${repo}` })
}

async function getAnalyze(request: Request, env?: unknown): Promise<Response> {
  const url = new URL(request.url)
  const owner = url.searchParams.get('owner')
  const repo = url.searchParams.get('repo')
  if (!owner || !repo) {
    return Response.json({ error: 'owner and repo are required.' }, { status: 400 })
  }

  const report = await analyzeRepository(owner, repo, parseEnv(env ?? {}))
  return Response.json(report)
}

export const Route = createFileRoute('/api/analyze')({
  server: {
    handlers: {
      POST: ({ request }) => postAnalyze(request),
      GET: ({ request, context }) => getAnalyze(request, context?.env)
    }
  }
})
