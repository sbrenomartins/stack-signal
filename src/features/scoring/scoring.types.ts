import type { RepositoryMetrics } from '../repository-analysis/types/repository-report'

export type HealthStatus = 'Excellent' | 'Healthy' | 'Needs Attention' | 'Risky' | 'Inactive'

export interface RepositoryHealthScore {
  overallScore: number
  activityScore: number
  maintenanceScore: number
  communityScore: number
  releaseScore: number
  repositoryScore: number
}

export interface RiskFlag {
  code: string
  label: string
  severity: 'low' | 'medium' | 'high'
  description: string
}

export type ScoringInput = RepositoryMetrics
