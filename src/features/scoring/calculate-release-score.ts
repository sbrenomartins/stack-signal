import { daysSince } from '../../shared/lib/dates'
import { clampScore } from './calculate-health-score'
import type { ScoringInput } from './scoring.types'

export function calculateReleaseScore(input: ScoringInput, now = new Date()): number {
  if (input.releasesCount === 0) return 20
  const latestReleaseDays = input.latestReleaseDate ? daysSince(input.latestReleaseDate, now) : 999
  const recencyScore = latestReleaseDays <= 30 ? 55 : latestReleaseDays <= 180 ? 42 : latestReleaseDays <= 365 ? 28 : 12
  const volumeScore = Math.min(input.releasesCount, 10) * 4.5
  return clampScore(recencyScore + volumeScore)
}
