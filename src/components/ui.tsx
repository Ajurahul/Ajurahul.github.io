import type { AnchorHTMLAttributes, ReactNode } from 'react'

export type BtnVariant = 'primary' | 'secondary'

export const btnClass = (variant: BtnVariant = 'secondary'): string =>
  [
    'press inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium',
    variant === 'primary'
      ? 'bg-accent text-accent-fg hover:bg-accent/90'
      : 'border border-line bg-surface text-fg hover:bg-raised',
  ].join(' ')

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: BtnVariant
  children: ReactNode
}

export function ButtonLink({ variant, children, href, ...rest }: ButtonLinkProps) {
  const external = href?.startsWith('http')
  return (
    <a
      href={href}
      className={btnClass(variant)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  )
}

export function Chip({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-line bg-raised px-2 py-1 text-[13px] leading-none text-fg/80">
      {children}
    </span>
  )
}

interface SectionProps {
  id: string
  title: string
  lede?: string
  children: ReactNode
}

export function Section({ id, title, lede, children }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-16 py-16 sm:py-24">
      <div className="mx-auto max-w-page px-5 sm:px-8">
        <h2 id={`${id}-title`} className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h2>
        {lede && <p className="mt-3 max-w-2xl text-lg leading-relaxed text-muted">{lede}</p>}
        <div className="mt-10">{children}</div>
      </div>
    </section>
  )
}

interface ChipGroup {
  title: string
  items: string[]
}

/** Labelled rows of chips: a quieter structure than a grid of identical cards. */
export function ChipRows({ groups, label }: { groups: ChipGroup[]; label: string }) {
  return (
    <dl aria-label={label} className="divide-y divide-line border-y border-line">
      {groups.map((g) => (
        <div key={g.title} className="grid gap-3 py-5 md:grid-cols-[14rem_1fr] md:gap-8">
          <dt className="font-medium">{g.title}</dt>
          <dd>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((i) => (
                <li key={i}>
                  <Chip>{i}</Chip>
                </li>
              ))}
            </ul>
          </dd>
        </div>
      ))}
    </dl>
  )
}
