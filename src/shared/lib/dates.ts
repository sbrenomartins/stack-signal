export function daysSince(date: string, now = new Date()): number {
  const then = new Date(date).getTime()
  if (Number.isNaN(then)) return 999
  return Math.max(0, Math.floor((now.getTime() - then) / 86_400_000))
}

export function formatDate(date: string | null): string {
  if (!date) return 'Unknown'
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(date))
}
