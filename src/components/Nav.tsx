import { useState } from 'react'
import { Download, Eye, Menu, Moon, Sun, X } from 'lucide-react'
import { profile } from '../data/profile'
import { asset } from '../lib/asset'
import { btnClass } from './ui'
import { sectionHref } from '../lib/routes'

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

interface NavProps {
  active: string
  dark: boolean
  onToggleTheme: () => void
}

export default function Nav({ active, dark, onToggleTheme }: NavProps) {
  const [open, setOpen] = useState(false)
  const linkClass = (id: string) =>
    `relative rounded-md px-3 py-2 text-sm transition-colors ${
      active === id ? 'text-fg after:absolute after:inset-x-3 after:bottom-0 after:h-px after:bg-accent' : 'text-muted hover:text-fg'
    }`

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/85 backdrop-blur">
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-page items-center justify-between px-5 sm:px-8">
        <a href={sectionHref('home')} className="font-semibold tracking-tight" aria-label="Aju K, back to top">
          Aju K
        </a>
        <ul className="hidden items-center gap-1 xl:flex">
          {navItems.map((n) => (
            <li key={n.id}>
              <a href={sectionHref(n.id)} className={linkClass(n.id)} aria-current={active === n.id ? 'true' : undefined}>
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
            className="press flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-muted hover:text-fg"
          >
            {dark ? <Sun aria-hidden className="size-4" /> : <Moon aria-hidden className="size-4" />}
          </button>
          <a
            href={asset(profile.resumePath)}
            download
            className={`${btnClass('primary')} hidden !py-2 xl:inline-flex`}
          >
            <Download aria-hidden className="size-4" />
            Resume
          </a>
          <a href={asset(profile.cvViewPath)} className={`${btnClass('secondary')} hidden !py-2 xl:inline-flex`}>
            <Eye aria-hidden className="size-4" />
            View CV
          </a>
          <button
            type="button"
            className="press flex size-11 shrink-0 items-center justify-center rounded-lg border border-line bg-surface text-muted hover:text-fg xl:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X aria-hidden className="size-4" /> : <Menu aria-hidden className="size-4" />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="menu-in border-t border-line bg-ink xl:hidden">
          <ul className="mx-auto flex max-w-page flex-col px-5 py-3 sm:px-8">
            {navItems.map((n) => (
              <li key={n.id}>
                <a href={sectionHref(n.id)} onClick={() => setOpen(false)} className={`${linkClass(n.id)} block py-3`}>
                  {n.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a href={asset(profile.resumePath)} download className={`${btnClass('primary')} w-full`}>
                <Download aria-hidden className="size-4" />
                Download resume
              </a>
            </li>
            <li className="pt-2">
              <a href={asset(profile.cvViewPath)} className={`${btnClass('secondary')} w-full`}>
                <Eye aria-hidden className="size-4" />
                View CV
              </a>
            </li>
            <li className="pt-2">
              <a href={asset(profile.cvDownloadPath)} download className={`${btnClass('secondary')} w-full`}>
                <Download aria-hidden className="size-4" />
                Download CV
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
