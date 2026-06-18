import type { HealthStatus, RiskFlag, RepositoryHealthScore } from '../../scoring/scoring.types'

export interface RepositoryMetrics {
  name: string
  owner: string
  description: string | null
  stars: number
  forks: number
  watchers: number
  openIssues: number
  primaryLanguage: string | null
  license: string | null
  topics: string[]
  createdAt: string
  lastPushedAt: string | null
  defaultBranch: string
  contributorsCount: number
  releasesCount: number
  latestReleaseDate: string | null
  commitsLast30Days: number
  commitsLast90Days: number
  openPullRequests: number
  mergedPullRequestsLast30Days: number
  closedIssuesLast30Days: number
  readmeDetected: boolean
}

export interface RepositoryReport {
  repository: RepositoryMetrics
  score: RepositoryHealthScore
  status: HealthStatus
  riskFlags: RiskFlag[]
  generatedAt: string
  source: 'live' | 'mock'
}
