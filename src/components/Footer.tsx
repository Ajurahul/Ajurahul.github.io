import { profile } from '../data/profile'

export default function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <div className="mx-auto flex max-w-page flex-col justify-between gap-2 px-5 text-sm text-muted sm:flex-row sm:px-8">
        <p>© {new Date().getFullYear()} {profile.name}</p>
        <a href="#home" className="hover:text-fg">
          Back to top
        </a>
      </div>
    </footer>
  )
}
