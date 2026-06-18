import { useState, type FormEvent } from 'react'
import { Search } from 'lucide-react'
import { Button } from '../../../shared/components/Button'
import { Input } from '../../../shared/components/Input'
import { parseGitHubUrl } from '../lib/parse-github-url'
import { repositoryUrlSchema } from '../schemas/repository-url.schema'

export function RepositoryUrlForm() {
  const [url, setUrl] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function onSubmit(event: FormEvent) {
    event.preventDefault()
    setError('')
    const result = repositoryUrlSchema.safeParse({ url })
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? 'Enter a valid GitHub repository URL.')
      return
    }

    setLoading(true)
    const { owner, repo } = parseGitHubUrl(result.data.url)
    window.location.assign(`/r/${owner}/${repo}`)
  }

  return (
    <form className="space-y-3" onSubmit={onSubmit}>
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="repository-url">
          GitHub repository URL
        </label>
        <Input
          id="repository-url"
          placeholder="Paste a GitHub repository URL"
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          aria-invalid={error ? 'true' : 'false'}
        />
        <Button className="gap-2 whitespace-nowrap sm:w-52" type="submit" disabled={loading}>
          <Search size={16} aria-hidden="true" />
          {loading ? 'Loading' : 'Analyze repository'}
        </Button>
      </div>
      {error ? <p className="font-mono text-sm text-danger">{error}</p> : null}
    </form>
  )
}
