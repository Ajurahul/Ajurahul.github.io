import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import { projects } from '../data/projects'
import ArchitectureDiagram from '../components/ArchitectureDiagram'
import { Chip, Section } from '../components/ui'
import { projectHref } from '../lib/routes'

const ids = ['logiq', 'codespyder', 'spydersense']
const items = ids.map((id) => projects.find((p) => p.id === id)!)

export default function AIEngineering() {
  const [activeId, setActiveId] = useState(ids[0])
  const active = items.find((p) => p.id === activeId) ?? items[0]

  return (
    <Section
      id="ai-engineering"
      title="AI engineering"
      lede="Three internal tools built around one idea: turn engineering data into context that people and agents can act on. CodeSpyder extracts the data, SpyderSense makes it retrievable for agents, and LogIQ applies Google ADK and LLM workflows to incident data."
    >
      <div role="tablist" aria-label="AI engineering platforms" className="flex flex-wrap items-center gap-2">
        {items.map((p, i) => (
          <div key={p.id} className="flex items-center gap-2">
            <button
              role="tab"
              type="button"
              id={`tab-${p.id}`}
              aria-selected={p.id === activeId}
              aria-controls="ai-panel"
              onClick={() => setActiveId(p.id)}
              className={`press rounded-lg border px-4 py-2 text-sm font-medium ${
                p.id === activeId
                  ? 'border-accent bg-accent/10 text-fg'
                  : 'border-line bg-surface text-muted hover:text-fg'
              }`}
            >
              {p.name}
            </button>
            {i === 0 && <ChevronRight aria-hidden className="size-4 text-muted" />}
          </div>
        ))}
      </div>
      <div key={active.id} id="ai-panel" role="tabpanel" aria-labelledby={`tab-${active.id}`} className="fade-in mt-6">
        <p className="max-w-[68ch] leading-relaxed text-fg/90">{active.summary}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {active.stack.map((t) => (
            <Chip key={t}>{t}</Chip>
          ))}
        </div>
        {active.diagram && (
          <div className="mt-6">
            <ArchitectureDiagram key={active.id} diagram={active.diagram} />
          </div>
        )}
        <a href={projectHref(active.id)} className="mt-5 inline-block text-sm font-medium text-accent">
          Read the {active.name} case study
        </a>
      </div>
    </Section>
  )
}
