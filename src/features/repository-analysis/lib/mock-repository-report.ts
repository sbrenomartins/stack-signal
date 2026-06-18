import { calculateRepositoryHealthScore } from '../../scoring/calculate-repository-health-score'
import { getHealthStatus } from '../../scoring/calculate-health-score'
import { generateRiskFlags } from '../../scoring/generate-risk-flags'
import type { RepositoryMetrics, RepositoryReport } from '../types/repository-report'

export function createMockRepositoryReport(owner: string, repo: string, now = new Date()): RepositoryReport {
  const metrics: RepositoryMetrics = {
    name: repo,
    owner,
    description: 'Mock repository signal report used when live GitHub access is unavailable.',
    stars: 4200,
    forks: 730,
    watchers: 140,
    openIssues: 42,
    primaryLanguage: 'TypeScript',
    license: 'MIT',
    topics: ['open-source', 'developer-tools'],
    createdAt: '2020-01-01T00:00:00Z',
    lastPushedAt: new Date(now.getTime() - 4 * 86_400_000).toISOString(),
    defaultBranch: 'main',
    contributorsCount: 18,
    releasesCount: 12,
    latestReleaseDate: new Date(now.getTime() - 22 * 86_400_000).toISOString(),
    commitsLast30Days: 24,
    commitsLast90Days: 82,
    openPullRequests: 8,
    mergedPullRequestsLast30Days: 14,
    closedIssuesLast30Days: 18,
    readmeDetected: true
  }
  const score = calculateRepositoryHealthScore(metrics, now)

  return {
    repository: metrics,
    score,
    status: getHealthStatus(score.overallScore),
    riskFlags: generateRiskFlags(metrics, now),
    generatedAt: now.toISOString(),
    source: 'mock'
  }
}
