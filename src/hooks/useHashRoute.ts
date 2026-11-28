import { useEffect, useState } from 'react'

export type Route = { name: 'home' } | { name: 'project'; id: string }

const parse = (hash: string): Route => {
  const m = /^#\/projects\/([\w-]+)$/.exec(hash)
  return m ? { name: 'project', id: m[1] } : { name: 'home' }
}

/** Hash-based routing: works on GitHub Pages without server rewrites. */
export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parse(window.location.hash))
  useEffect(() => {
    const onChange = () => setRoute(parse(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}
