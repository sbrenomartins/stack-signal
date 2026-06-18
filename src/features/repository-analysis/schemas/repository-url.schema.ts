import { z } from 'zod'
import { parseGitHubUrl } from '../lib/parse-github-url'

export const repositoryUrlSchema = z.object({
  url: z
    .string()
    .trim()
    .url('Enter a valid GitHub repository URL.')
    .refine(
      (value) => {
        try {
          parseGitHubUrl(value)
          return true
        } catch {
          return false
        }
      },
      { message: 'Use a public GitHub repository URL, for example https://github.com/facebook/react.' }
    )
})

export type RepositoryUrlInput = z.infer<typeof repositoryUrlSchema>
