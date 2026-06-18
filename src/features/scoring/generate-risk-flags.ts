import { daysSince } from '../../shared/lib/dates'
import type { RiskFlag, ScoringInput } from './scoring.types'

export function generateRiskFlags(input: ScoringInput, now = new Date()): RiskFlag[] {
  const flags: RiskFlag[] = []
  const lastPushDays = input.lastPushedAt ? daysSince(input.lastPushedAt, now) : 999
  const latestReleaseDays = input.latestReleaseDate ? daysSince(input.latestReleaseDate, now) : 999

  if (lastPushDays > 180) {
    flags.push({
      code: 'stale-activity',
      label: 'No recent repository activity',
      severity: 'high',
      description: 'The default branch has not been pushed to in more than 180 days.'
    })
  }

  if (input.openIssues > 200 && input.closedIssuesLast30Days < 5) {
    flags.push({
      code: 'issue-backlog',
      label: 'Large unresolved issue backlog',
      severity: 'medium',
      description: 'Open issues are high and recent issue closure is low.'
    })
  }

  if (input.releasesCount > 0 && latestReleaseDays > 365) {
    flags.push({
      code: 'stale-release',
      label: 'No release in the last year',
      severity: 'medium',
      description: 'The latest release is more than one year old.'
    })
  }

  if (!input.readmeDetected) {
    flags.push({
      code: 'missing-readme',
      label: 'README not detected',
      severity: 'medium',
      description: 'The repository does not expose a README through the GitHub API.'
    })
  }

  if (!input.license) {
    flags.push({
      code: 'missing-license',
      label: 'No license detected',
      severity: 'low',
      description: 'Consumers may not have clear reuse rights without a repository license.'
    })
  }

  return flags
}
