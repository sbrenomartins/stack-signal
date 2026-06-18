import type { RepositoryMetrics } from '../../features/repository-analysis/types/repository-report'
import type { GitHubReleaseResponse, GitHubRepositoryResponse, GitHubSearchResponse } from './github.types'

export interface GitHubClientOptions {
  token?: string
  fetcher?: typeof fetch
}

export class GitHubClient {
  private readonly token?: string
  private readonly fetcher: typeof fetch

  constructor(options: GitHubClientOptions = {}) {
    this.token = options.token
    this.fetcher = options.fetcher ?? fetch
  }

  async getRepositoryMetrics(owner: string, repo: string, now = new Date()): Promise<RepositoryMetrics> {
    const repository = await this.request<GitHubRepositoryResponse>(`/repos/${owner}/${repo}`)
    const [contributors, releases, commits30, commits90, openPrs, mergedPrs30, closedIssues30, readme] = await Promise.all([
      this.countContributors(owner, repo),
      this.getReleases(owner, repo),
      this.searchCount(`repo:${owner}/${repo} type:commit committer-date:>=${toIsoDate(daysAgo(30, now))}`),
      this.searchCount(`repo:${owner}/${repo} type:commit committer-date:>=${toIsoDate(daysAgo(90, now))}`),
      this.searchCount(`repo:${owner}/${repo} is:pr is:open`),
      this.searchCount(`repo:${owner}/${repo} is:pr is:merged merged:>=${toIsoDate(daysAgo(30, now))}`),
      this.searchCount(`repo:${owner}/${repo} is:issue is:closed closed:>=${toIsoDate(daysAgo(30, now))}`),
      this.hasReadme(owner, repo)
    ])

    return {
      name: repository.name,
      owner: repository.owner.login,
      description: repository.description,
      stars: repository.stargazers_count,
      forks: repository.forks_count,
      watchers: repository.watchers_count,
      openIssues: repository.open_issues_count,
      primaryLanguage: repository.language,
      license: repository.license?.spdx_id ?? null,
      topics: repository.topics ?? [],
      createdAt: repository.created_at,
      lastPushedAt: repository.pushed_at,
      defaultBranch: repository.default_branch,
      contributorsCount: contributors,
      releasesCount: releases.length,
      latestReleaseDate: releases[0]?.published_at ?? null,
      commitsLast30Days: commits30,
      commitsLast90Days: commits90,
      openPullRequests: openPrs,
      mergedPullRequestsLast30Days: mergedPrs30,
      closedIssuesLast30Days: closedIssues30,
      readmeDetected: readme
    }
  }

  private async countContributors(owner: string, repo: string): Promise<number> {
    const contributors = await this.request<unknown[]>(`/repos/${owner}/${repo}/contributors?per_page=1&anon=true`)
    return contributors.length
  }

  private async getReleases(owner: string, repo: string): Promise<GitHubReleaseResponse[]> {
    return this.request<GitHubReleaseResponse[]>(`/repos/${owner}/${repo}/releases?per_page=10`)
  }

  private async hasReadme(owner: string, repo: string): Promise<boolean> {
    try {
      await this.request(`/repos/${owner}/${repo}/readme`)
      return true
    } catch {
      return false
    }
  }

  private async searchCount(query: string): Promise<number> {
    const result = await this.request<GitHubSearchResponse>(`/search/issues?q=${encodeURIComponent(query)}&per_page=1`)
    return result.total_count
  }

  private async request<T>(path: string): Promise<T> {
    const response = await this.fetcher(`https://api.github.com${path}`, {
      headers: {
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
        ...(this.token ? { Authorization: `Bearer ${this.token}` } : {})
      }
    })

    if (!response.ok) {
      throw new Error(`GitHub API request failed with ${response.status}.`)
    }

    return response.json() as Promise<T>
  }
}

function daysAgo(days: number, now: Date): Date {
  return new Date(now.getTime() - days * 86_400_000)
}

function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10)
}
