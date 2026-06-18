import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { BadgeSnippet } from './BadgeSnippet'

describe('BadgeSnippet', () => {
  it('renders badge markdown', () => {
    render(<BadgeSnippet owner="facebook" repo="react" />)
    expect(screen.getByText(/!\[StackSignal\]/)).toBeInTheDocument()
    expect(screen.getByText(/\/badge\/facebook\/react/)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /copy/i })).toBeInTheDocument()
  })
})
