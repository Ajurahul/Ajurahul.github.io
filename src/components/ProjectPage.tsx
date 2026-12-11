import { ArrowLeft, ArrowRight } from 'lucide-react'
import { projects } from '../data/projects'
import type { Project } from '../data/types'
import ArchitectureDiagram from './ArchitectureDiagram'
import { Chip } from './ui'
import { projectHref, sectionHref } from '../lib/routes'
import { asset } from '../lib/asset'

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
      <div className="mt-3">{children}</div>
    </section>
  )
}

export default function ProjectPage({ project }: { project: Project }) {
  const index = projects.findIndex((p) => p.id === project.id)
  const next = projects[(index + 1) % projects.length]
  return (
    <article className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-16">
      <a href={sectionHref('projects')} className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg">
        <ArrowLeft aria-hidden className="size-4" />
        All projects
      </a>
      <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">{project.name}</h1>
      <p className="mt-2 text-lg text-muted">
        {project.tagline} · {project.org}
        {project.period ? ` · ${project.period}` : ''}
      </p>
      <img
        src={asset(project.image)}
        alt={project.imageAlt}
        className="mt-7 aspect-[16/8] w-full rounded-xl border border-line object-cover"
      />
      <ul className="mt-4 flex flex-wrap gap-2">
        {project.categories.map((c) => (
          <li key={c}>
            <Chip>{c}</Chip>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-xl leading-relaxed text-fg/90">{project.summary}</p>

      <Block title="The problem">
        <p className="leading-relaxed text-fg/90">{project.problem}</p>
      </Block>
      <Block title="Technical approach">
        <p className="leading-relaxed text-fg/90">{project.approach}</p>
      </Block>
      {project.diagram && (
        <div className="mt-10">
          <ArchitectureDiagram diagram={project.diagram} />
        </div>
      )}
      <Block title="My contributions">
        <ul className="space-y-3">
          {project.contributions.map((c) => (
            <li key={c} className="flex gap-3 leading-relaxed text-fg/90">
              <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
              {c}
            </li>
          ))}
        </ul>
      </Block>
      <Block title="Technology">
        <ul className="flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <li key={t}>
              <Chip>{t}</Chip>
            </li>
          ))}
        </ul>
      </Block>

      <nav aria-label="Next project" className="mt-14 border-t border-line pt-6">
        <a href={projectHref(next.id)} className="inline-flex items-center gap-2 font-medium text-accent">
          Next project: {next.name}
          <ArrowRight aria-hidden className="size-4" />
        </a>
      </nav>
    </article>
  )
}
