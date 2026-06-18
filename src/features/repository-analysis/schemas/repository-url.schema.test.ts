import { describe, expect, it } from 'vitest'
import { repositoryUrlSchema } from './repository-url.schema'

describe('repositoryUrlSchema', () => {
  it('accepts valid GitHub repository URLs', () => {
    expect(repositoryUrlSchema.safeParse({ url: 'https://github.com/microsoft/typescript' }).success).toBe(true)
  })

  it('rejects invalid repository URLs', () => {
    expect(repositoryUrlSchema.safeParse({ url: 'https://github.com' }).success).toBe(false)
  })
})
