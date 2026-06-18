import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { HealthScoreCard } from './HealthScoreCard'

describe('HealthScoreCard', () => {
  it('renders score and status', () => {
    render(<HealthScoreCard score={92} status="Excellent" />)
    expect(screen.getByText('92')).toBeInTheDocument()
    expect(screen.getByText('Excellent')).toBeInTheDocument()
  })
})
