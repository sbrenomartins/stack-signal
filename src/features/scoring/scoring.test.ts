import { describe, expect, it } from 'vitest'
import type { RepositoryMetrics } from '../repository-analysis/types/repository-report'
import { calculateActivityScore } from './calculate-activity-score'
import { calculateCommunityScore } from './calculate-community-score'
import { getHealthStatus } from './calculate-health-score'
import { calculateMaintenanceScore } from './calculate-maintenance-score'
import { calculateReleaseScore } from './calculate-release-score'
import { calculateRepositoryHealthScore } from './calculate-repository-health-score'
import { calculateRepositoryScore } from './calculate-repository-score'
import { generateRiskFlags } from './generate-risk-flags'

const now = new Date('2026-06-17T00:00:00Z')

const baseMetrics: RepositoryMetrics = {
  name: 'react',
  owner: 'facebook',
  description: 'The library for web and native user interfaces.',
  stars: 230000,
  forks: 47000,
  watchers: 6700,
  openIssues: 900,
  primaryLanguage: 'JavaScript',
  license: 'MIT',
  topics: ['react', 'javascript', 'ui'],
  createdAt: '2013-05-24T00:00:00Z',
  lastPushedAt: '2026-06-15T00:00:00Z',
  defaultBranch: 'main',
  contributorsCount: 80,
  releasesCount: 10,
  latestReleaseDate: '2026-06-01T00:00:00Z',
  commitsLast30Days: 90,
  commitsLast90Days: 210,
  openPullRequests: 60,
  mergedPullRequestsLast30Days: 45,
  closedIssuesLast30Days: 35,
  readmeDetected: true
}

describe('scoring', () => {
  it('calculates health status bands', () => {
    expect(getHealthStatus(95)).toBe('Excellent')
    expect(getHealthStatus(82)).toBe('Healthy')
    expect(getHealthStatus(65)).toBe('Needs Attention')
    expect(getHealthStatus(45)).toBe('Risky')
    expect(getHealthStatus(20)).toBe('Inactive')
  })

  it('calculates each subscore', () => {
    expect(calculateActivityScore(baseMetrics, now)).toBeGreaterThan(80)
    expect(calculateMaintenanceScore(baseMetrics)).toBeGreaterThan(50)
    expect(calculateCommunityScore(baseMetrics)).toBe(100)
    expect(calculateReleaseScore(baseMetrics, now)).toBe(100)
    expect(calculateRepositoryScore(baseMetrics)).toBeGreaterThan(80)
  })

  it('calculates the weighted repository score', () => {
    const score = calculateRepositoryHealthScore(baseMetrics, now)
    const expectedOverallScore = Math.round(
      score.activityScore * 0.3 +
        score.maintenanceScore * 0.25 +
        score.communityScore * 0.2 +
        score.releaseScore * 0.15 +
        score.repositoryScore * 0.1
    )
    expect(score.overallScore).toBe(expectedOverallScore)
    expect(score).toMatchObject({
      activityScore: expect.any(Number),
      maintenanceScore: expect.any(Number),
      communityScore: expect.any(Number),
      releaseScore: expect.any(Number),
      repositoryScore: expect.any(Number)
    })
  })

  it('generates deterministic risk flags', () => {
    const flags = generateRiskFlags(
      {
        ...baseMetrics,
        lastPushedAt: '2025-01-01T00:00:00Z',
        latestReleaseDate: '2024-01-01T00:00:00Z',
        readmeDetected: false,
        license: null
      },
      now
    )
    expect(flags.map((flag) => flag.code)).toEqual(expect.arrayContaining(['stale-activity', 'stale-release', 'missing-readme', 'missing-license']))
  })
})
