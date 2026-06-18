import type { HTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export function Card({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn('rounded-sm border-2 border-border bg-surface p-5 shadow-[6px_6px_0_#181818]', className)} {...props} />
}
