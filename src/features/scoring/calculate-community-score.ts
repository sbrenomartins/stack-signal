import { clampScore } from './calculate-health-score'
import type { ScoringInput } from './scoring.types'

export function calculateCommunityScore(input: ScoringInput): number {
  const starsScore = Math.min(Math.log10(input.stars + 1) * 18, 45)
  const forksScore = Math.min(Math.log10(input.forks + 1) * 14, 30)
  const contributorsScore = Math.min(input.contributorsCount * 2.5, 25)
  return clampScore(starsScore + forksScore + contributorsScore)
}
