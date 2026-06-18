import { createFileRoute } from '@tanstack/react-router'
import { Github } from 'lucide-react'
import { RepositoryUrlForm } from '../features/repository-analysis/components/RepositoryUrlForm'

const examples = ['facebook/react', 'vercel/next.js', 'supabase/supabase']

export const Route = createFileRoute('/')({
  component: HomePage
})

function HomePage() {
  return (
    <main className="min-h-screen bg-bg text-foreground">
      <div className="mx-auto flex min-h-screen max-w-5xl flex-col justify-center px-6 py-12">
        <section className="max-w-3xl space-y-6 border-l-2 border-border pl-5">
          <p className="font-mono text-sm font-semibold uppercase text-accent">StackSignal</p>
          <h1 className="text-4xl font-bold leading-tight text-foreground sm:text-6xl">Know if a project is alive before you depend on it.</h1>
          <p className="max-w-2xl text-lg text-muted">
            Analyze public GitHub repositories and understand their activity, maintenance, release rhythm, community signals, and risk flags.
          </p>
          <RepositoryUrlForm />
          <p className="font-mono text-sm text-muted">Try facebook/react, vercel/next.js, or supabase/supabase.</p>
          <div className="flex flex-wrap gap-2">
            {examples.map((example) => (
              <a className="rounded-sm border-2 border-border bg-surface px-3 py-2 font-mono text-sm font-semibold text-foreground transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-surface2 hover:text-accent hover:shadow-[4px_4px_0_#F4F1EA] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg" href={`/r/${example}`} key={example}>
                {example}
              </a>
            ))}
          </div>
          <nav className="flex flex-wrap gap-4 text-sm font-semibold">
            <a className="text-accent underline-offset-4 hover:text-foreground hover:underline focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg" href="/methodology">Methodology</a>
            <a className="inline-flex items-center gap-2 text-accent underline-offset-4 hover:text-foreground hover:underline focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg" href="https://github.com/stacksignal/stacksignal">
              <Github size={16} aria-hidden="true" />
              GitHub repository
            </a>
          </nav>
          <p className="font-mono text-xs uppercase text-muted">Free, open source, no login, no AI.</p>
        </section>
      </div>
    </main>
  )
}

export default HomePage
