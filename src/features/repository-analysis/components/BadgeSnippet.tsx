import { Copy } from 'lucide-react'
import { useState } from 'react'
import { Button } from '../../../shared/components/Button'
import { getBadgeMarkdown } from '../lib/repository-report-copy'

export function BadgeSnippet({ owner, repo }: { owner: string; repo: string }) {
  const [copied, setCopied] = useState(false)
  const markdown = getBadgeMarkdown(owner, repo, typeof window === 'undefined' ? '' : window.location.origin)

  async function copy() {
    await navigator.clipboard?.writeText(markdown)
    setCopied(true)
  }

  return (
    <div className="rounded-sm border-2 border-border bg-surface p-4 shadow-[6px_6px_0_#181818]">
      <div className="flex items-center justify-between gap-3">
        <p className="font-semibold text-foreground">README badge</p>
        <Button className="min-h-8 gap-2 px-3 py-1 text-xs" type="button" onClick={copy}>
          <Copy size={14} aria-hidden="true" />
          {copied ? 'Copied' : 'Copy'}
        </Button>
      </div>
      <code className="mt-3 block overflow-x-auto rounded-sm border border-border bg-bg p-3 font-mono text-xs text-foreground">{markdown}</code>
    </div>
  )
}
