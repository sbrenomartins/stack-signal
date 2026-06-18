import { daysSince } from '../../shared/lib/dates'
import { clampScore } from './calculate-health-score'
import type { ScoringInput } from './scoring.types'

export function calculateActivityScore(input: ScoringInput, now = new Date()): number {
  const lastPushDays = input.lastPushedAt ? daysSince(input.lastPushedAt, now) : 999
  const pushScore = lastPushDays <= 7 ? 45 : lastPushDays <= 30 ? 35 : lastPushDays <= 90 ? 20 : 0
  const commits30Score = Math.min(input.commitsLast30Days, 20) * 1.5
  const commits90Score = Math.min(input.commitsLast90Days, 60) * 0.4
  return clampScore(pushScore + commits30Score + commits90Score)
}
