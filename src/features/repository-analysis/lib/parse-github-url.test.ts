import { describe, expect, it } from 'vitest'
import { parseGitHubUrl } from './parse-github-url'

describe('parseGitHubUrl', () => {
  it('parses a public GitHub repository URL', () => {
    expect(parseGitHubUrl('https://github.com/facebook/react')).toEqual({ owner: 'facebook', repo: 'react' })
  })

  it('strips a .git suffix', () => {
    expect(parseGitHubUrl('https://github.com/facebook/react.git')).toEqual({ owner: 'facebook', repo: 'react' })
  })

  it('rejects non-GitHub hosts', () => {
    expect(() => parseGitHubUrl('https://example.com/facebook/react')).toThrow('Only github.com')
  })
})
