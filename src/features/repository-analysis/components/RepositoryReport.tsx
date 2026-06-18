import { ExternalLink, Share2 } from 'lucide-react'
import { Badge } from '../../../shared/components/Badge'
import { Button } from '../../../shared/components/Button'
import { formatDate } from '../../../shared/lib/dates'
import { formatCompactNumber } from '../../../shared/lib/numbers'
import { BadgeSnippet } from './BadgeSnippet'
import { HealthScoreCard } from './HealthScoreCard'
import { MetricCard } from './MetricCard'
import { RiskFlagList } from './RiskFlagList'
import { SubscoreCard } from './SubscoreCard'
import type { RepositoryReport as RepositoryReportType } from '../types/repository-report'

export function RepositoryReport({ report }: { report: RepositoryReportType }) {
  const repository = report.repository

  async function share() {
    const url = window.location.href
    if (navigator.share) {
      await navigator.share({ title: `${repository.owner}/${repository.name} on StackSignal`, url })
      return
    }
    await navigator.clipboard?.writeText(url)
  }

  return (
    <div className="space-y-8">
      <header className="space-y-4">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
          <div>
            <p className="font-mono text-sm font-semibold uppercase text-accent">Repository report</p>
            <h1 className="break-words text-3xl font-bold text-foreground">{repository.owner}/{repository.name}</h1>
            {repository.description ? <p className="mt-2 max-w-3xl text-muted">{repository.description}</p> : null}
          </div>
          <div className="flex flex-wrap gap-2">
            <a className="inline-flex min-h-10 items-center gap-2 rounded-sm border-2 border-border bg-surface px-4 py-2 text-sm font-bold text-foreground transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-surface2 hover:text-accent hover:shadow-[4px_4px_0_#F4F1EA] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg" href={`https://github.com/${repository.owner}/${repository.name}`}>
              <ExternalLink size={16} aria-hidden="true" />
              GitHub
            </a>
            <Button className="gap-2" type="button" onClick={share}>
              <Share2 size={16} aria-hidden="true" />
              Share
            </Button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <Badge>{repository.primaryLanguage ?? 'Unknown language'}</Badge>
          <Badge>{repository.license ?? 'No license'}</Badge>
          <Badge>{report.source} data</Badge>
        </div>
      </header>

      <HealthScoreCard score={report.score.overallScore} status={report.status} />

      <section className="grid gap-4 md:grid-cols-5">
        <SubscoreCard label="Activity" score={report.score.activityScore} />
        <SubscoreCard label="Maintenance" score={report.score.maintenanceScore} />
        <SubscoreCard label="Community" score={report.score.communityScore} />
        <SubscoreCard label="Release" score={report.score.releaseScore} />
        <SubscoreCard label="Repository" score={report.score.repositoryScore} />
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold text-foreground">Key metrics</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <MetricCard label="Stars" value={formatCompactNumber(repository.stars)} />
          <MetricCard label="Forks" value={formatCompactNumber(repository.forks)} />
          <MetricCard label="Open issues" value={repository.openIssues} />
          <MetricCard label="Contributors" value={repository.contributorsCount} />
          <MetricCard label="Releases" value={repository.releasesCount} />
          <MetricCard label="Latest release" value={formatDate(repository.latestReleaseDate)} />
          <MetricCard label="Commits in 30 days" value={repository.commitsLast30Days} />
          <MetricCard label="Closed issues in 30 days" value={repository.closedIssuesLast30Days} />
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-xl font-bold text-foreground">Risk flags</h2>
        <RiskFlagList flags={report.riskFlags} />
      </section>

      <BadgeSnippet owner={repository.owner} repo={repository.name} />
    </div>
  )
}
