import type { HealthStatus } from './scoring.types'

export function clampScore(score: number): number {
  if (!Number.isFinite(score)) return 0
  return Math.max(0, Math.min(100, Math.round(score)))
}

export function getHealthStatus(score: number): HealthStatus {
  const normalized = clampScore(score)
  if (normalized >= 90) return 'Excellent'
  if (normalized >= 75) return 'Healthy'
  if (normalized >= 60) return 'Needs Attention'
  if (normalized >= 40) return 'Risky'
  return 'Inactive'
}
