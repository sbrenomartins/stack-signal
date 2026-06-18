export interface GitHubRepositoryResponse {
  name: string
  owner: { login: string }
  description: string | null
  stargazers_count: number
  forks_count: number
  watchers_count: number
  open_issues_count: number
  language: string | null
  license: { spdx_id: string; name: string } | null
  topics?: string[]
  created_at: string
  pushed_at: string | null
  default_branch: string
}

export interface GitHubReleaseResponse {
  published_at: string | null
}

export interface GitHubSearchResponse {
  total_count: number
}
