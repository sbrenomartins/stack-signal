import { clampScore } from './calculate-health-score'
import type { ScoringInput } from './scoring.types'

export function calculateRepositoryScore(input: ScoringInput): number {
  const readmeScore = input.readmeDetected ? 30 : 0
  const licenseScore = input.license ? 22 : 0
  const languageScore = input.primaryLanguage ? 14 : 0
  const topicsScore = Math.min(input.topics.length, 5) * 4
  const descriptionScore = input.description && input.description.trim().length > 0 ? 14 : 0
  return clampScore(readmeScore + licenseScore + languageScore + topicsScore + descriptionScore)
}
