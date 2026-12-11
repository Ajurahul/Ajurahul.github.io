import { useState } from 'react'
import { ArrowRight, Download, Mail } from 'lucide-react'
import { profile } from '../data/profile'
import { skills } from '../data/skills'
import { asset } from '../lib/asset'
import { ButtonLink, Chip } from '../components/ui'
import { sectionHref } from '../lib/routes'

const tabs = ['Backend', 'AI & Intelligent Systems', 'Cloud & DevOps'] as const

function StackDashboard() {
  const [tab, setTab] = useState<(typeof tabs)[number]>(tabs[0])
  const items = skills.find((g) => g.title === tab)?.items ?? []
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_16px_48px_-32px_rgb(0_0_0/0.45)]">
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="font-mono text-xs text-muted">stack.json</span>
      </div>
      <div className="p-4 sm:p-5">
        <div role="tablist" aria-label="Technology areas" className="flex flex-wrap gap-1">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              type="button"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className={`press rounded-md px-3 py-1.5 text-sm ${
                tab === t ? 'bg-raised text-fg' : 'text-muted hover:text-fg'
              }`}
            >
              {t === 'AI & Intelligent Systems' ? 'AI' : t}
            </button>
          ))}
        </div>
        <div key={tab} role="tabpanel" className="fade-in mt-4 flex min-h-[7.5rem] flex-wrap content-start gap-2">
          {items.map((i) => (
            <Chip key={i}>{i}</Chip>
          ))}
        </div>
        <pre className="mt-4 whitespace-pre-wrap break-words rounded-lg border border-line bg-ink p-4 font-mono text-xs leading-6 text-muted">
          <code>
            {'{\n  "role": '}
            <span className="text-accent">"Development Engineer 2"</span>
            {',\n  "company": '}
            <span className="text-accent">"Comcast / Sky"</span>
            {',\n  "platforms": ['}
            <span className="text-accent">"Sky UK"</span>
            {', '}
            <span className="text-accent">"Sky Italy"</span>
            {'],\n  "focus": ['}
            <span className="text-accent">"Java 21"</span>
            {', '}
            <span className="text-accent">"Spring Boot"</span>
            {', '}
            <span className="text-accent">"Agentic AI"</span>
            {']\n}'}
          </code>
        </pre>
      </div>
    </div>
  )
}

export default function Hero() {
  // One orchestrated entrance with short, uneven steps.
  const steps = [0, 60, 110, 150, 185, 215]
  const delay = (n: number) => ({ animationDelay: `${steps[n]}ms` })
  return (
    <section id="home" aria-label="Introduction" className="scroll-mt-20 pb-14 pt-14 sm:pb-20 sm:pt-20">
      <div className="mx-auto grid max-w-page items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="min-w-0">
          <div className="hero-in flex items-center gap-3" style={delay(0)}>
            <img
              src={asset('images/portrait.webp')}
              alt="Portrait of Aju K"
              width={48}
              height={48}
              className="size-12 rounded-full border border-line object-cover"
            />
            <span className="text-sm text-muted">{profile.role}</span>
          </div>
          <h1 className="hero-in mt-6 text-5xl font-semibold tracking-tight sm:text-6xl" style={delay(1)}>
            Hi, I’m {profile.name}.
            <span className="sr-only"> {profile.headline} specializing in Java, Spring Boot, React, Angular and Agentic AI.</span>
          </h1>
          <p className="hero-in mt-4 max-w-xl text-2xl font-medium leading-snug text-fg/90" style={delay(2)}>
            {profile.tagline}
          </p>
          <p className="hero-in mt-4 max-w-xl text-lg leading-relaxed text-muted" style={delay(3)}>
            {profile.intro}
          </p>
          <div className="hero-in mt-8 flex flex-wrap gap-3" style={delay(4)}>
            <ButtonLink href={sectionHref('projects')} variant="primary">
              Explore my work
              <ArrowRight aria-hidden className="size-4" />
            </ButtonLink>
            <ButtonLink href={asset(profile.resumePath)} download>
              <Download aria-hidden className="size-4" />
              Download resume
            </ButtonLink>
            <ButtonLink href={sectionHref('contact')}>
              <Mail aria-hidden className="size-4" />
              Get in touch
            </ButtonLink>
          </div>
          <ul className="hero-in mt-8 flex flex-wrap gap-x-3 gap-y-1 text-sm text-muted" style={delay(5)}>
            {profile.heroStack.map((t, i) => (
              <li key={t} className="flex gap-3">
                {t}
                {i < profile.heroStack.length - 1 && <span aria-hidden>|</span>}
              </li>
            ))}
          </ul>
        </div>
        <div className="hero-in min-w-0" style={delay(3)}>
          <StackDashboard />
        </div>
      </div>
    </section>
  )
}
