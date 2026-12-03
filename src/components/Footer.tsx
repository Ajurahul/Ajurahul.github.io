import { profile } from '../data/profile'
import { sectionHref } from '../lib/routes'

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-page flex-col justify-between gap-4 px-5 text-sm text-muted sm:flex-row sm:px-8">
        <p>
          <span suppressHydrationWarning>© {new Date().getFullYear()}</span> {profile.name} · {profile.location}
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          <li>
            <a href={`mailto:${profile.email}`} className="hover:text-fg">
              Email
            </a>
          </li>
          <li>
            <a href={profile.github} target="_blank" rel="noopener noreferrer me" className="hover:text-fg">
              GitHub
            </a>
          </li>
          <li>
            <a href={profile.linkedin} target="_blank" rel="noopener noreferrer me" className="hover:text-fg">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={sectionHref('home')} className="hover:text-fg">
              Back to top
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
