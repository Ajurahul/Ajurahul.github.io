import { useState } from 'react'
import { ChevronDown, ChevronRight } from 'lucide-react'
import type { Diagram } from '../data/types'

export default function ArchitectureDiagram({ diagram }: { diagram: Diagram }) {
  const all = diagram.stages.flatMap((s) => s.nodes)
  const [selectedId, setSelectedId] = useState(all[0].id)
  const selected = all.find((n) => n.id === selectedId) ?? all[0]

  return (
    <figure className="rounded-xl border border-line bg-surface p-4 sm:p-6">
      <figcaption className="mb-5 text-sm text-muted">
        {diagram.title}. Select a component to see what it does.
      </figcaption>
      <div className="flex flex-col items-stretch gap-2 md:flex-row md:gap-1">
        {diagram.stages.map((stage, i) => (
          <div key={stage.label} className="flex flex-col gap-2 md:flex-1 md:flex-row md:items-center md:gap-1">
            <div className="flex flex-1 flex-col gap-2">
              <div className="text-sm text-muted">{stage.label}</div>
              {stage.nodes.map((node) => {
                const on = node.id === selected.id
                return (
                  <button
                    key={node.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => setSelectedId(node.id)}
                    className={`press rounded-lg border px-3 py-2.5 text-left text-sm font-medium ${
                      on
                        ? 'border-accent bg-accent/10 text-fg'
                        : 'border-line bg-raised text-fg hover:border-muted'
                    }`}
                  >
                    {node.label}
                  </button>
                )
              })}
            </div>
            {i < diagram.stages.length - 1 && (
              <>
                <ChevronDown aria-hidden className="mx-auto size-4 shrink-0 text-muted md:hidden" />
                <ChevronRight aria-hidden className="hidden size-4 shrink-0 self-center text-muted md:block" />
              </>
            )}
          </div>
        ))}
      </div>
      <div aria-live="polite" className="mt-5 rounded-lg border border-line bg-ink px-4 py-3">
        <p key={selected.id} className="fade-in font-medium">{selected.label}</p>
        <p key={`${selected.id}-d`} className="fade-in mt-1 max-w-[68ch] text-sm leading-relaxed text-muted">{selected.detail}</p>
      </div>
    </figure>
  )
}
