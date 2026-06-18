import type { HealthStatus } from '../../features/scoring/scoring.types'

const statusColors: Record<HealthStatus, string> = {
  Excellent: '#2f855a',
  Healthy: '#3f7f4f',
  'Needs Attention': '#b7791f',
  Risky: '#c05621',
  Inactive: '#9b2c2c'
}

export function generateBadgeSvg(status: HealthStatus, score: number): string {
  const brand = 'StackSignal'
  const label = `${status} ${score}`
  const brandWidth = 86
  const labelWidth = Math.max(88, label.length * 7 + 16)
  const totalWidth = brandWidth + labelWidth

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${totalWidth}" height="20" role="img" aria-label="${brand} | ${label}">
  <title>${brand} | ${label}</title>
  <linearGradient id="s" x2="0" y2="100%">
    <stop offset="0" stop-color="#fff" stop-opacity=".18"/>
    <stop offset="1" stop-color="#000" stop-opacity=".18"/>
  </linearGradient>
  <clipPath id="r"><rect width="${totalWidth}" height="20" rx="3" fill="#fff"/></clipPath>
  <g clip-path="url(#r)">
    <rect width="${brandWidth}" height="20" fill="#24292f"/>
    <rect x="${brandWidth}" width="${labelWidth}" height="20" fill="${statusColors[status]}"/>
    <rect width="${totalWidth}" height="20" fill="url(#s)"/>
  </g>
  <g fill="#fff" text-anchor="middle" font-family="Verdana,Geneva,sans-serif" font-size="11">
    <text x="${brandWidth / 2}" y="15">${brand}</text>
    <text x="${brandWidth + labelWidth / 2}" y="15">${label}</text>
  </g>
</svg>`
}
