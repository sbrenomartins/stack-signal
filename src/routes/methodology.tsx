import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/methodology')({
  component: MethodologyPage
})

function MethodologyPage() {
  return (
    <main className="min-h-screen bg-bg px-6 py-10 text-foreground">
      <article className="mx-auto max-w-3xl space-y-6">
        <a className="font-mono text-sm font-semibold uppercase text-accent underline-offset-4 hover:text-foreground hover:underline focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg" href="/">StackSignal</a>
        <h1 className="text-4xl font-bold">Scoring methodology</h1>
        <p className="text-muted">
          StackSignal uses deterministic scoring from public repository metadata. Scores are intended as a dependency-risk signal, not a judgment of project quality.
        </p>
        <section className="space-y-3 border-t-2 border-border pt-5">
          <h2 className="text-xl font-bold">Overall score</h2>
          <p className="overflow-x-auto rounded-sm border-2 border-border bg-surface p-4 font-mono text-sm text-foreground shadow-[6px_6px_0_#181818]">
            activityScore * 0.30 + maintenanceScore * 0.25 + communityScore * 0.20 + releaseScore * 0.15 + repositoryScore * 0.10
          </p>
        </section>
        <section className="space-y-3 border-t-2 border-border pt-5">
          <h2 className="text-xl font-bold">Health statuses</h2>
          <ul className="list-disc space-y-2 pl-5 text-muted">
            <li>90 to 100: Excellent</li>
            <li>75 to 89: Healthy</li>
            <li>60 to 74: Needs Attention</li>
            <li>40 to 59: Risky</li>
            <li>0 to 39: Inactive</li>
          </ul>
        </section>
        <section className="space-y-3 border-t-2 border-border pt-5">
          <h2 className="text-xl font-bold">Subscores</h2>
          <p className="text-muted">
            Activity measures recent commits and pushes. Maintenance measures pull request and issue movement. Community measures stars, forks, and contributors. Release measures release cadence. Repository quality checks README, license, language, topics, and description.
          </p>
        </section>
      </article>
    </main>
  )
}
