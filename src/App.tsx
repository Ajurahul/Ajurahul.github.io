import { useEffect } from 'react'
import Nav, { navItems } from './components/Nav'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'
import { projects } from './data/projects'
import { useHashRoute } from './hooks/useHashRoute'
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

const homeTitle = document.title
const sectionIds = navItems.map((n) => n.id)

export default function App() {
  const route = useHashRoute()
  const { dark, toggle } = useTheme()
  const active = useScrollSpy(sectionIds, route.name === 'home')
  const project = route.name === 'project' ? projects.find((p) => p.id === route.id) : undefined

  // After the route renders: scroll to the requested section, or to the top of a project page.
  useEffect(() => {
    document.title = project ? `${project.name} – Aju K` : homeTitle
    if (route.name === 'project') {
      window.scrollTo(0, 0)
      return
    }
    const id = window.location.hash.slice(1)
    if (id) requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView())
  }, [route, project])

  return (
    <>
      <Nav active={route.name === 'home' ? active : ''} dark={dark} onToggleTheme={toggle} />
      <main>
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
        {route.name === 'project' &&
          (project ? (
            <div key={project.id} className="fade-in">
              <ProjectPage project={project} />
            </div>
          ) : (
            <p className="mx-auto max-w-3xl px-5 py-24 sm:px-8">
              That project does not exist. <a href="#projects" className="text-accent">Browse all projects</a>.
            </p>
          ))}
      </main>
      <Footer />
    </>
  )
}
