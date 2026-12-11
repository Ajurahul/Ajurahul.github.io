import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { experience } from '../data/experience'
import { careerSpans } from '../lib/career'
import { Chip, Section } from '../components/ui'
import type { ExperienceEntry } from '../data/types'
import { projectHref } from '../lib/routes'

function Entry({ entry, defaultOpen }: { entry: ExperienceEntry; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen)
  const panelId = `exp-${entry.company.replace(/\W+/g, '-').toLowerCase()}`
  return (
    <li className="relative pl-8 sm:pl-10">
      <span aria-hidden className="absolute left-0 top-2 size-3 rounded-full border-2 border-accent bg-ink" />
      <article className="rounded-xl border border-line bg-surface p-5 sm:p-6">
        <header>
          <h3 className="text-xl font-semibold tracking-tight">{entry.role}</h3>
          <p className="mt-1 text-fg/90">{entry.company}</p>
          <p className="mt-1 text-sm tabular-nums text-muted">
            {entry.period}
            {entry.location ? `, ${entry.location}` : ''}
          </p>
        </header>
        <p className="mt-4 max-w-[68ch] leading-relaxed text-fg/90">{entry.summary}</p>
        <ul className="mt-4 max-w-[68ch] space-y-2 text-sm leading-relaxed text-muted">
          {entry.highlights.map((h) => (
            <li key={h} className="flex gap-3">
              <span aria-hidden className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
              {h}
            </li>
          ))}
        </ul>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
          className="press mt-5 inline-flex items-center gap-1 text-sm font-medium text-accent"
        >
          {open ? 'Hide project details' : 'Show project details'}
          <ChevronDown aria-hidden className={`size-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
        </button>
        <div id={panelId} className="disclosure" data-open={open}>
          <div>
            <div className="mt-5 space-y-6 border-t border-line pt-5">
            {entry.details.map((d) => (
              <div key={d.title}>
                <h4 className="font-medium">{d.title}</h4>
                {d.period && <p className="text-sm tabular-nums text-muted">{d.period}</p>}
                <p className="mt-2 max-w-[68ch] text-sm leading-relaxed text-muted">{d.text}</p>
                {d.bullets && (
                  <ul className="mt-2 max-w-[68ch] list-disc space-y-1 pl-5 text-sm leading-relaxed text-muted">
                    {d.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {d.tech && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {d.tech.map((t) => (
                      <Chip key={t}>{t}</Chip>
                    ))}
                  </div>
                )}
                {d.projectId && (
                  <a href={projectHref(d.projectId)} className="mt-3 inline-block text-sm font-medium text-accent">
                    Read the case study
                  </a>
                )}
              </div>
            ))}
            </div>
          </div>
        </div>
      </article>
    </li>
  )
}

export default function Experience() {
  const spans = careerSpans()
  return (
    <Section
      id="experience"
      title="Experience"
      lede="From application security and modernization at Infosys to full-stack delivery, microservices and Agentic AI tools at Comcast / Sky."
    >
      <div className="mb-10 max-w-2xl" aria-hidden>
        <div className="flex gap-1">
          {spans.map((s, i) => (
            <div key={s.label} style={{ flexGrow: s.months }} className="min-w-0">
              <div className={`h-1.5 rounded-full ${i === spans.length - 1 ? 'bg-accent' : 'bg-line'}`} />
              <p className="mt-2 truncate text-sm text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
      <ol className="relative space-y-8 before:absolute before:bottom-0 before:left-[5px] before:top-3 before:w-px before:bg-line">
        {experience.map((e) => (
          <Entry key={e.company} entry={e} defaultOpen />
        ))}
      </ol>
    </Section>
  )
}
