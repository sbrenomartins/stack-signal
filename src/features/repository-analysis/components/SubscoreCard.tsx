import { Card } from '../../../shared/components/Card'
import { cn } from '../../../shared/lib/cn'

function scoreClassName(score: number) {
  if (score >= 75) return 'text-success'
  if (score >= 60) return 'text-warning'
  if (score < 40) return 'text-danger'
  return 'text-foreground'
}

export function SubscoreCard({ label, score }: { label: string; score: number }) {
  return (
    <Card>
      <p className="font-mono text-sm uppercase text-muted">{label}</p>
      <p className={cn('mt-2 text-2xl font-bold', scoreClassName(score))}>{score}</p>
    </Card>
  )
}
