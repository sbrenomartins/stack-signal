import type { RepositoryReport } from '../types/repository-report'

export function getReportTitle(report: RepositoryReport): string {
  return `${report.repository.owner}/${report.repository.name}`
}

export function getBadgeMarkdown(owner: string, repo: string, origin = ''): string {
  const base = origin.replace(/\/$/, '')
  return `[![StackSignal](${base}/badge/${owner}/${repo})](${base}/r/${owner}/${repo})`
}
