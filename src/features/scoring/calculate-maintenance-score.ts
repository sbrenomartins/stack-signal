import { clampScore } from './calculate-health-score'
import type { ScoringInput } from './scoring.types'

export function calculateMaintenanceScore(input: ScoringInput): number {
  const issuePressure = input.openIssues <= 10 ? 30 : input.openIssues <= 50 ? 22 : input.openIssues <= 200 ? 12 : 4
  const prPressure = input.openPullRequests <= 5 ? 20 : input.openPullRequests <= 25 ? 14 : input.openPullRequests <= 100 ? 8 : 2
  const mergedPrScore = Math.min(input.mergedPullRequestsLast30Days, 20) * 1.5
  const closedIssueScore = Math.min(input.closedIssuesLast30Days, 20)
  return clampScore(issuePressure + prPressure + mergedPrScore + closedIssueScore)
}
