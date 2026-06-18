import { AlertTriangle } from 'lucide-react'
import type { RiskFlag } from '../../scoring/scoring.types'

export function RiskFlagList({ flags }: { flags: RiskFlag[] }) {
  if (flags.length === 0) {
    return <p className="rounded-sm border-2 border-border bg-surface p-4 text-sm text-muted shadow-[6px_6px_0_#181818]">No risk flags detected.</p>
  }

  return (
    <ul className="space-y-3">
      {flags.map((flag) => (
        <li className="rounded-sm border-2 border-border bg-surface p-4 shadow-[6px_6px_0_#181818]" key={flag.code}>
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 text-danger" size={18} aria-hidden="true" />
            <div>
              <p className="font-semibold text-foreground">{flag.label}</p>
              <p className="text-sm text-muted">{flag.description}</p>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
