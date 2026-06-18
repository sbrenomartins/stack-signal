import { Card } from '../../../shared/components/Card'

export function MetricCard({ label, value }: { label: string; value: string | number }) {
  return (
    <Card>
      <p className="font-mono text-sm uppercase text-muted">{label}</p>
      <p className="mt-2 break-words text-xl font-semibold text-foreground">{value}</p>
    </Card>
  )
}
