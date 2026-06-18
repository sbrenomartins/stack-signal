import { createFileRoute } from '@tanstack/react-router'
import { analyzeRepository } from '../features/repository-analysis/lib/analyze-repository'
import { createMockRepositoryReport } from '../features/repository-analysis/lib/mock-repository-report'
import { getHealthStatus } from '../features/scoring/calculate-health-score'
import { parseEnv } from '../shared/config/env'
import { generateBadgeSvg } from '../shared/lib/badge-svg'

async function getBadge(owner: string, repo: string, env?: unknown): Promise<Response> {
  const parsedEnv = parseEnv(env ?? {})
  const report = await analyzeRepository(owner, repo, parsedEnv)
  const svg = generateBadgeSvg(getHealthStatus(report.score.overallScore), report.score.overallScore)

  return new Response(svg, {
    headers: {
      'content-type': 'image/svg+xml; charset=utf-8',
      'cache-control': `public, max-age=${parsedEnv.BADGE_CACHE_TTL_SECONDS}`
    }
  })
}

export async function GET(_request: Request, params?: { owner?: string; repo?: string }): Promise<Response> {
  const owner = params?.owner ?? 'owner'
  const repo = params?.repo ?? 'repo'
  const report = createMockRepositoryReport(owner, repo)
  const svg = generateBadgeSvg(getHealthStatus(report.score.overallScore), report.score.overallScore)

  return new Response(svg, {
    headers: {
      'content-type': 'image/svg+xml; charset=utf-8',
      'cache-control': 'public, max-age=3600'
    }
  })
}

export const Route = createFileRoute('/badge/$owner/$repo')({
  server: {
    handlers: {
      GET: ({ params, context }) => getBadge(params.owner, params.repo, context?.env)
    }
  }
})
