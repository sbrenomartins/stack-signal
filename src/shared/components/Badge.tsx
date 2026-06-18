import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export function Badge({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn('inline-flex items-center rounded-sm border border-border bg-surface2 px-2 py-1 font-mono text-xs font-semibold uppercase text-foreground', className)}
      {...props}
    />
  )
}
