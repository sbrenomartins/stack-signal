import { Card } from '../../../shared/components/Card'
import { cn } from '../../../shared/lib/cn'
import type { HealthStatus } from '../../scoring/scoring.types'

const statusClassName: Record<HealthStatus, string> = {
  Excellent: 'border-success bg-success text-bg',
  Healthy: 'border-success bg-success text-bg',
  'Needs Attention': 'border-warning bg-warning text-bg',
  Risky: 'border-danger bg-danger text-bg',
  Inactive: 'border-danger bg-danger text-bg'
}

export function HealthScoreCard({ score, status }: { score: number; status: HealthStatus }) {
  return (
    <Card className="flex items-center justify-between gap-4 bg-surface2">
      <div>
        <p className="font-mono text-sm font-semibold uppercase text-muted">Overall health</p>
        <p className="text-5xl font-bold text-foreground">{score}</p>
      </div>
      <span className={cn('rounded-sm border-2 px-3 py-2 font-mono text-sm font-bold uppercase', statusClassName[status])}>{status}</span>
    </Card>
  )
}
