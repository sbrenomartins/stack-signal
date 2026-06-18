import { describe, expect, it } from 'vitest'
import { generateBadgeSvg } from './badge-svg'

describe('generateBadgeSvg', () => {
  it('returns a valid SVG badge string', () => {
    const svg = generateBadgeSvg('Healthy', 92)
    expect(svg).toContain('<svg')
    expect(svg).toContain('StackSignal')
    expect(svg).toContain('StackSignal | Healthy 92')
    expect(svg).toContain('Healthy 92')
    expect(svg).toContain('role="img"')
  })
})
