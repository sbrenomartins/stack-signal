import { createReportCache } from '../../../shared/cache/report-cache'
import type { AppEnv } from '../../../shared/config/env'
import { GitHubClient } from '../../../shared/github/github-client'
import { calculateRepositoryHealthScore } from '../../scoring/calculate-repository-health-score'
import { getHealthStatus } from '../../scoring/calculate-health-score'
import { generateRiskFlags } from '../../scoring/generate-risk-flags'
import type { RepositoryReport } from '../types/repository-report'
import { createMockRepositoryReport } from './mock-repository-report'

export async function analyzeRepository(owner: string, repo: string, env?: Partial<AppEnv>): Promise<RepositoryReport> {
  const cache = createReportCache(env?.STACKSIGNAL_KV, env?.REPORT_CACHE_TTL_SECONDS, env?.DISABLE_CACHE)
  const cached = await cache.get(owner, repo)
  if (cached) return cached

  const now = new Date()

  try {
    if (env?.USE_MOCK_GITHUB || env?.GITHUB_TOKEN === 'mock') {
      throw new Error('Mock mode requested.')
    }

    const github = new GitHubClient({ token: env?.GITHUB_TOKEN })
    const metrics = await github.getRepositoryMetrics(owner, repo, now)
    const score = calculateRepositoryHealthScore(metrics, now)
    const report: RepositoryReport = {
      repository: metrics,
      score,
      status: getHealthStatus(score.overallScore),
      riskFlags: generateRiskFlags(metrics, now),
      generatedAt: now.toISOString(),
      source: 'live'
    }
    await cache.set(owner, repo, report)
    return report
  } catch {
    const report = createMockRepositoryReport(owner, repo, now)
    await cache.set(owner, repo, report)
    return report
  }
}
