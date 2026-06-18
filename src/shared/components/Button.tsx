import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../lib/cn'

export function Button({ className, ...props }: ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      className={cn(
        'inline-flex min-h-10 items-center justify-center rounded-sm border-2 border-border bg-foreground px-4 py-2 text-sm font-bold text-bg transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-accent hover:shadow-[4px_4px_0_#F4F1EA] focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-bg disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:bg-foreground disabled:hover:shadow-none',
        className
      )}
      {...props}
    />
  )
}
