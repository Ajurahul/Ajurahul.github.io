import { useEffect } from 'react'
import Nav, { navItems } from './components/Nav'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'
import { projects } from './data/projects'
import type { Route } from './lib/routes'
import { sectionHref } from './lib/routes'
import { useScrollSpy } from './hooks/useScrollSpy'
import { useTheme } from './hooks/useTheme'
import Hero from './sections/Hero'
import About from './sections/About'
import Experience from './sections/Experience'
import Projects from './sections/Projects'
import AIEngineering from './sections/AIEngineering'
import Skills from './sections/Skills'
import Achievements from './sections/Achievements'
import Contact from './sections/Contact'

const sectionIds = navItems.map((n) => n.id)

export default function App({ route }: { route: Route }) {
  const { dark, toggle } = useTheme()
  const active = useScrollSpy(sectionIds, route.name === 'home')
  const project = route.name === 'project' ? projects.find((p) => p.id === route.id) : undefined

  // Page titles and meta tags are written at build time (see scripts/prerender.mjs).
  // Here we only honour a #section link once the page has hydrated.
  useEffect(() => {
    if (route.name !== 'home') {
      window.scrollTo(0, 0)
      return
    }
    const id = window.location.hash.slice(1)
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [route])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-fg"
      >
        Skip to content
      </a>
      <Nav active={route.name === 'home' ? active : ''} dark={dark} onToggleTheme={toggle} />
      <main id="main">
        {route.name === 'home' && (
          <>
            <Hero />
            <About />
            <Experience />
            <Projects />
            <AIEngineering />
            <Skills />
            <Achievements />
            <Contact />
          </>
        )}
        {route.name === 'project' && project && (
          <div className="fade-in">
            <ProjectPage project={project} />
          </div>
        )}
        {(route.name === 'notfound' || (route.name === 'project' && !project)) && (
          <div className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
            <h1 className="text-4xl font-semibold tracking-tight">Page not found</h1>
            <p className="mt-4 text-lg text-muted">
              That page does not exist. <a href={sectionHref('projects')} className="text-accent underline">Browse all projects</a>{' '}
              or <a href={sectionHref('home')} className="text-accent underline">return to the home page</a>.
            </p>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}
