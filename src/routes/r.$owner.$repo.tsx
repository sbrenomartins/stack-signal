import { createFileRoute } from '@tanstack/react-router'
import { createServerFn } from '@tanstack/react-start'
import { RepositoryReport } from '../features/repository-analysis/components/RepositoryReport'
import { analyzeRepository } from '../features/repository-analysis/lib/analyze-repository'
import { parseEnv } from '../shared/config/env'

const getRepositoryReport = createServerFn({ method: 'GET' })
  .validator((input: { owner: string; repo: string }) => input)
  .handler(({ context, data }) => analyzeRepository(data.owner, data.repo, parseEnv(context?.env ?? {})))

export const Route = createFileRoute('/r/$owner/$repo')({
  loader: ({ params }) => getRepositoryReport({ data: params }),
  component: RepositoryReportPage
})

function RepositoryReportPage() {
  const report = Route.useLoaderData()

  return (
    <main className="min-h-screen bg-bg px-6 py-8 text-foreground">
      <div className="mx-auto max-w-6xl">
        <RepositoryReport report={report} />
      </div>
    </main>
  )
}

export default RepositoryReportPage
