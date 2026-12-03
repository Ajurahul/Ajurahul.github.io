import { projects } from '../data/projects'

export type Route = { name: 'home' } | { name: 'project'; id: string } | { name: 'notfound' }

const base = (): string => import.meta.env.BASE_URL

/** Map a URL pathname (including the Vite base) to a route. Project pages are real, prerendered paths. */
export function routeFromPath(pathname: string): Route {
  const rel = pathname.startsWith(base()) ? pathname.slice(base().length) : pathname.replace(/^\//, '')
  const clean = rel.replace(/index\.html$/, '').replace(/\/+$/, '')
  if (clean === '') return { name: 'home' }
  const m = /^projects\/([\w-]+)$/.exec(clean)
  if (m && projects.some((p) => p.id === m[1])) return { name: 'project', id: m[1] }
  return { name: 'notfound' }
}

/** Absolute-from-root URL for a project page, e.g. /projects/logiq/ */
export const projectHref = (id: string): string => `${base()}projects/${id}/`

/** Link to a section of the home page; works from any page. */
export const sectionHref = (id: string): string => `${base()}#${id}`
