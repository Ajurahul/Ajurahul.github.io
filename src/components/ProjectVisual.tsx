import type { Project } from '../data/types'

const descriptions: Record<string, string> = {
  logiq: 'Datadog logs and traces flow through analysis into incident findings.',
  codespyder: 'Source repositories flow through analysis into structured release intelligence.',
  spydersense: 'Code intelligence is retrieved through keyword and vector search for an AI agent.',
  'selfcare-split': 'A selfcare monolith is split into domain services with shared APIs.',
  prospect: 'Customer and seller onboarding journeys connect to shared backend capabilities.',
}

const titles: Record<string, string[]> = {
  logiq: ['Datadog', 'Log analysis', 'Incident findings'],
  codespyder: ['Source code', 'Static analysis', 'Release data'],
  spydersense: ['CodeSpyder data', 'Hybrid retrieval', 'ADK agent'],
  'selfcare-split': ['Selfcare app', 'Domain services', 'Private APIs'],
  prospect: ['AOL customer', 'Prospect', 'AFD seller'],
}

export default function ProjectVisual({ projectId }: { projectId: Project['id'] }) {
  const labels = titles[projectId] ?? ['Input', 'Processing', 'Output']
  const points = [100, 360, 620]

  return (
    <svg
      viewBox="0 0 720 180"
      role="img"
      aria-label={descriptions[projectId] ?? 'Project workflow illustration.'}
      className="mb-5 block h-auto w-full overflow-hidden rounded-lg border border-line bg-ink"
    >
      <defs>
        <linearGradient id={`glow-${projectId}`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="rgb(var(--accent))" stopOpacity=".24" />
          <stop offset="1" stopColor="rgb(var(--accent))" stopOpacity="0" />
        </linearGradient>
        <pattern id={`grid-${projectId}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M24 0H0V24" fill="none" stroke="rgb(var(--line))" strokeOpacity=".5" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="720" height="180" fill="rgb(var(--ink))" />
      <rect width="720" height="180" fill={`url(#grid-${projectId})`} opacity=".52" />
      <circle cx="360" cy="90" r="120" fill={`url(#glow-${projectId})`} />
      <path d={`M${points[0] + 43} 90H${points[1] - 43} M${points[1] + 43} 90H${points[2] - 43}`} fill="none" stroke="rgb(var(--accent))" strokeOpacity=".72" strokeWidth="2" />
      {points.map((x, index) => (
        <g key={labels[index]}>
          <circle cx={x} cy="90" r="43" fill="rgb(var(--surface))" stroke="rgb(var(--accent))" strokeOpacity={index === 1 ? 1 : 0.65} strokeWidth={index === 1 ? 2 : 1.5} />
          <circle cx={x} cy="90" r="35" fill="none" stroke="rgb(var(--line))" strokeDasharray="2 5" />
          <circle cx={x} cy="90" r="4" fill="rgb(var(--accent))" />
          <text x={x} y="151" fill="rgb(var(--muted))" fontFamily="Geist, sans-serif" fontSize="13" textAnchor="middle">{labels[index]}</text>
        </g>
      ))}
      {[310, 570].map((x) => <path key={x} d={`M${x - 8} 84l8 6-8 6`} fill="none" stroke="rgb(var(--accent))" strokeWidth="2" />)}
      <path d="M100 90c0-17 13-30 30-30m0 60c-17 0-30-13-30-30m520-30c17 0 30 13 30 30m-30 30c17 0 30-13 30-30" fill="none" stroke="rgb(var(--muted))" strokeOpacity=".45" />
    </svg>
  )
}
