import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { additionalSkyWork, categories, projects, smallBuilds } from '../data/projects'
import type { Category } from '../data/types'
import { Chip, Section } from '../components/ui'
import { projectHref } from '../lib/routes'
import { asset } from '../lib/asset'

export default function Projects() {
  const [filter, setFilter] = useState<Category | 'All'>('All')
  const featuredOrder = ['logiq', 'codespyder', 'spydersense', 'selfcare-split', 'prospect']
  const orderedProjects = [...projects].sort((a, b) => featuredOrder.indexOf(a.id) - featuredOrder.indexOf(b.id))
  const shown = filter === 'All' ? orderedProjects : orderedProjects.filter((p) => p.categories.includes(filter))
  const wideFirst = shown.length % 2 === 1 && shown.length > 1

  return (
    <Section
      id="projects"
      title="Projects"
      lede="Backend engineering for Sky UK and Sky Italy, alongside internal platforms for AI-assisted engineering. Open a project for the problem, approach and my contribution."
    >
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {(['All', ...categories] as const).map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={filter === c}
            onClick={() => setFilter(c)}
            className={`press rounded-lg border px-3 py-1.5 text-sm ${
              filter === c
                ? 'border-accent bg-accent/10 text-fg'
                : 'border-line bg-surface text-muted hover:text-fg'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul key={filter} className="fade-in mt-8 grid gap-5 md:grid-cols-2">
        {shown.map((p, i) => (
          <li key={p.id} className={wideFirst && i === 0 ? 'md:col-span-2' : ''}>
            <a
              href={projectHref(p.id)}
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-surface transition-colors hover:border-muted"
            >
              <div className="aspect-[16/8] overflow-hidden bg-base">
                <img
                  src={asset(p.image)}
                  alt={p.imageAlt}
                  loading="lazy"
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-xl font-semibold tracking-tight">{p.name}</h3>
                  <p className="mt-1 text-sm text-muted">
                    {p.tagline} · {p.org}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden
                  className="size-5 shrink-0 text-muted transition-colors group-hover:text-accent"
                />
              </div>
              <p className="mt-4 leading-relaxed text-fg/90">{p.summary}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {p.stack.slice(0, 6).map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
              <span className="mt-5 text-sm font-medium text-accent">
                Read the case study<span className="sr-only">: {p.name}</span>
              </span>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <div className="mt-14">
        <h3 className="text-lg font-semibold">Additional Sky delivery exposure</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          {additionalSkyWork.map((w) => (
            <li key={w}>
              <Chip>{w}</Chip>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-12">
        <h3 className="text-lg font-semibold">Smaller builds</h3>
        <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {smallBuilds.map((b) => (
            <li key={b.name} className="rounded-xl border border-line bg-surface p-4">
              <h4 className="font-medium">
                {b.href ? (
                  <a href={b.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                    {b.name}
                    <ArrowUpRight aria-hidden className="size-4" />
                    <span className="sr-only">(opens GitHub)</span>
                  </a>
                ) : (
                  b.name
                )}
              </h4>
              <p className="mt-1 text-sm leading-relaxed text-muted">{b.text}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {b.tech.map((t) => (
                  <Chip key={t}>{t}</Chip>
                ))}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
