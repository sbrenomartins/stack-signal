export function reportCacheKey(owner: string, repo: string): string {
  return `report:${owner.toLowerCase()}/${repo.toLowerCase()}`
}
