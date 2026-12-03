import { renderToString } from 'react-dom/server'
import App from './App'
import { projects } from './data/projects'
import type { Route } from './lib/routes'
import { metaFor, absolute, ogImage, ogImageAlt } from './lib/seo'
import { gaMeasurementId } from './lib/analytics'

export { metaFor, absolute, ogImage, ogImageAlt, gaMeasurementId }

export const routes: Route[] = [{ name: 'home' }, ...projects.map((p) => ({ name: 'project' as const, id: p.id }))]
export const notFoundRoute: Route = { name: 'notfound' }

export const render = (route: Route): string => renderToString(<App route={route} />)
