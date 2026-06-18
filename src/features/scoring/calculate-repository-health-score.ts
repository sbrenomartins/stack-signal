import { calculateActivityScore } from './calculate-activity-score'
import { calculateCommunityScore } from './calculate-community-score'
import { clampScore } from './calculate-health-score'
import { calculateMaintenanceScore } from './calculate-maintenance-score'
import { calculateReleaseScore } from './calculate-release-score'
import { calculateRepositoryScore } from './calculate-repository-score'
import type { RepositoryHealthScore, ScoringInput } from './scoring.types'

export function calculateRepositoryHealthScore(input: ScoringInput, now = new Date()): RepositoryHealthScore {
  const activityScore = calculateActivityScore(input, now)
  const maintenanceScore = calculateMaintenanceScore(input)
  const communityScore = calculateCommunityScore(input)
  const releaseScore = calculateReleaseScore(input, now)
  const repositoryScore = calculateRepositoryScore(input)

  return {
    activityScore,
    maintenanceScore,
    communityScore,
    releaseScore,
    repositoryScore,
    overallScore: clampScore(
      activityScore * 0.3 +
        maintenanceScore * 0.25 +
        communityScore * 0.2 +
        releaseScore * 0.15 +
        repositoryScore * 0.1
    )
  }
}
