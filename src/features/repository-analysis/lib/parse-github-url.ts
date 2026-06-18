export interface ParsedGitHubUrl {
  owner: string
  repo: string
}

export function parseGitHubUrl(value: string): ParsedGitHubUrl {
  const url = new URL(value)
  if (url.hostname !== 'github.com') {
    throw new Error('Only github.com repository URLs are supported.')
  }

  const [owner, rawRepo] = url.pathname.split('/').filter(Boolean)
  if (!owner || !rawRepo) {
    throw new Error('Enter a GitHub repository URL like https://github.com/facebook/react.')
  }

  const repo = rawRepo.replace(/\.git$/, '')
  if (!/^[A-Za-z0-9_.-]+$/.test(owner) || !/^[A-Za-z0-9_.-]+$/.test(repo)) {
    throw new Error('Repository owner or name contains unsupported characters.')
  }

  return { owner, repo }
}
