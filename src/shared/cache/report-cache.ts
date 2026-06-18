import type { RepositoryReport } from '../../features/repository-analysis/types/repository-report'
import { reportCacheKey } from './cache-keys'

export interface ReportCache {
  get(owner: string, repo: string): Promise<RepositoryReport | null>
  set(owner: string, repo: string, report: RepositoryReport): Promise<void>
}

export function createReportCache(kv?: KVNamespace, ttlSeconds = 21_600, disabled = false): ReportCache {
  return {
    async get(owner, repo) {
      if (!kv || disabled) return null
      return kv.get<RepositoryReport>(reportCacheKey(owner, repo), 'json')
    },
    async set(owner, repo, report) {
      if (!kv || disabled) return
      await kv.put(reportCacheKey(owner, repo), JSON.stringify(report), { expirationTtl: ttlSeconds })
    }
  }
}
