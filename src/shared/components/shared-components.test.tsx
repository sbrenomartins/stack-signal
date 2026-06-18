import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Badge } from './Badge'
import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'

describe('shared UI components', () => {
  it('renders a button with forwarded props', () => {
    render(<Button disabled>Analyze</Button>)
    expect(screen.getByRole('button', { name: 'Analyze' })).toBeDisabled()
  })

  it('renders an input with accessible label wiring', () => {
    render(
      <label>
        Repository URL
        <Input name="repositoryUrl" />
      </label>
    )
    expect(screen.getByLabelText('Repository URL')).toHaveAttribute('name', 'repositoryUrl')
  })

  it('renders card and badge content', () => {
    render(
      <Card>
        <Badge>Open source</Badge>
      </Card>
    )
    expect(screen.getByText('Open source')).toBeInTheDocument()
  })
})
